<template>
  <Modal @hidden="handleHidden" ref="modal">
    <div class="w-[50rem] bg-white rounded dark:bg-black-700">
      <div class="flex border-b relative">
        <div class="px-5 py-4">
          <div class="font-bold text-lg dark:text-white">1:1 Meeting Suggested Flow</div>
          <div class="text-md dark:text-black-400">
            A simple guide to structure effective 1:1 meetings, promote open communication, address
            concerns, and support growth.
          </div>
        </div>
        <div>
          <button type="button" class="ml-auto p-4" @click="hide">
            <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer" />
          </button>
        </div>
      </div>
      <div>
        <div class="max-h-[calc(100vh-300px)] overflow-y-auto p-4">
          <div class="flex flex-col gap-2 mt-4 max-w-[400px] mx-auto">
            <!-- Loop through all the macros -->
            <Draggable
              class="relative min-h-[20px]"
              :list="macros"
              identifier-field="alias"
              @sorted="handleSorted"
            >
              <template v-slot:body="{ item }">
                <div
                  class="handle flex rounded-lg border border-black-200 dark:border-black-600 dark:text-white bg-white dark:bg-black-600"
                >
                  <div class="px-4 py-3">
                    <MacroIcon :macro="item.alias" class="text-lg w-[20px]" />
                  </div>
                  <div class="flex-1 py-2 pr-4">
                    <div class="font-bold text-lg dark:text-white">{{ item.name }}</div>
                    <div class="text-md dark:text-black-400">
                      {{ item.reason }}
                    </div>
                  </div>
                </div>
              </template>
            </Draggable>
          </div>
        </div>
        <div class="flex border-t border-black-200 dark:border-black-600 p-4">
          <div class="flex-1">Sort the items by dragging and dropping as you desire.</div>
          <button
            type="button"
            class="px-5 py-3 text-md font-medium text-center inline-flex items-center rounded-lg focus:ring-4 focus:outline-none bg-black-200 dark:bg-black-600 dark:text-white mr-2"
            @click="hide"
            :disabled="form.busy"
          >
            Cancel
          </button>
          <button
            type="button"
            class="px-5 py-3 text-md font-medium text-center inline-flex items-center text-white bg-primary border border-primary rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300 bg-[linear-gradient(110deg,#4D11F6,45%,#0f4acb,55%,#4D11F6)] bg-[length:200%_100%] animate-shimmer"
            :disabled="form.busy"
            @click="apply"
          >
            <Spinner v-if="form.busy" class="mr-3" />
            Apply
          </button>
        </div>
      </div>
    </div>
  </Modal>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted, computed, watch } from 'vue'
import { Spinner } from 'flowbite-vue'

// custom types
import type { Session } from '@/types/Session/Session'

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight'
import { sessionStore } from '@/stores/session/session'

// enums
import MacroName from '@/enum/modules/macro/MacroName'
import AiInsightType from '@/enum/modules/ai/AiInsightType'

// common components
import MacroIcon from '@/components/atomic-design/atoms/icons/oneOnOne/index.vue'
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import Draggable from '@/components/atomic-design/molecules/Draggable.vue'
import { macrosStore } from '@/stores/macro/macros'
import { authStore } from '@/stores/auth'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// refs
const modal = ref<InstanceType<typeof Modal>>()
const macros = ref<{ name: string; alias: string; reason: string }[]>([])
const form = ref(
  new Form({
    content: ''
  })
)
const oneOnOneMacros: any = {
  checkin: MacroName.checkin,
  agenda: MacroName.agenda,
  scoreboards: MacroName.scoreboards,
  top_priorities: MacroName.top_priorities,
  retro_stats: MacroName.retro_stats,
  coaching_log: MacroName.coaching_log,
  frameworks: MacroName.frameworks,
  deep_work_zone: MacroName.deep_work_zone,
  room_history: MacroName.room_history,
}

// computed
const aiInsight = computed(() => {
  return aiInsightStore().entries.find(
    (i) =>
      i.ai_insightable_id == props.session.session_id &&
      i.ai_insightable_type == 'session' &&
      i.type == AiInsightType.MeetingFlowSuggestion
  )
})
const enabledMacros = computed(() => macrosStore().entries.filter((macro) => macro.is_enabled))
const suggestedMacros = computed(() => {
  return JSON.parse(aiInsight.value?.content || '[]')
  .filter((macro: any) => enabledMacros.value.find((m) => m.name === macro.macro))
})

// functions
function show() {
  modal.value?.show()
}
function hide() {
  modal.value?.hide()
}
function handleSorted(data: any) {
  macros.value = data
}
function handleHidden() {
  if (props.session.meta?.meeting_flow_suggestion_status == 'pending') {
    const session_form = new Form({
      meta: {
        ...props.session.meta,
        meeting_flow_suggestion_status: 'disabled'
      }
    })
    sessionStore().patch(props.session.session_id, session_form, null, true)
  }
}
function updateSession() {
  // update session meta meeting_flow_suggestion_status
  const session_form = new Form({
    meta: {
      ...props.session.meta,
      meeting_flow_suggestion_status: 'active'
    }
  })
  form.value.content = JSON.stringify(
    macros.value.map((macro) => ({ macro: macro.name, reason: macro.reason, alias: macro.alias }))
  )
  if (aiInsight.value) {
    sessionStore().patch(props.session.session_id, session_form, null, true)
    aiInsightStore().patch(aiInsight.value.ai_insight_id, form.value, null, true)
    hide()
  }
}

function apply() {
  updateSession()
}
function fillMacros() {
  macros.value = []
  suggestedMacros.value.forEach((macro: { macro: string; alias: string; reason: string }) => {
    const _macro = Object.keys(oneOnOneMacros).find(
      (_key) => oneOnOneMacros[_key as keyof typeof oneOnOneMacros] === macro.macro
    )
    if (_macro && macros.value.find((i) => i.alias == _macro) == null) {
      macros.value.push({
        name: oneOnOneMacros[_macro as keyof typeof oneOnOneMacros],
        alias: _macro || '',
        reason: macro.reason
      })
    }
  })
}
function displayDialog() {
  if (aiInsight.value && props.session.meta?.meeting_flow_suggestion_status == 'pending') {
    show()
    fillMacros()
  }
}

onMounted(() => {
  if (authStore().isCurrentOrganizationGoTeam) {
    oneOnOneMacros.teramind = MacroName.teramind
    oneOnOneMacros.linkedin_learning = MacroName.linkedin_learning
  }
  
  displayDialog()
})

watch(
  () => [aiInsight.value, props.session],
  () => {
    displayDialog()
  }
)
</script>
