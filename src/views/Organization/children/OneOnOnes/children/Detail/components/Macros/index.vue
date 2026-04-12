<template>
  <div>
    <PerfectScrollbar class="!absolute w-full h-full p-2 text-lg">
      <router-link
        :to="{ name: 'one_on_one.main', query: routeRedirection.query }"
        custom
        v-slot="{ route, isActive, href, navigate }"
      >
        <a
          v-tippy="{ content: '1on1 Room', placement: 'left' }"
          class="block relative w-full h-[40px] rounded mb-2 dark:text-black-400"
          :href="href"
          @click="
            (evt) => {
              navigate(evt)
              macroControl.updateCurrentPage(route.name)
            }
          "
          :class="
            macroControl.getClass(route.name) +
            (isActive ? 'text-primary bg-blue-100 dark:bg-black-600' : '')
          "
        >
          <Fa
            :icon="['fal', 'video']"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
          />
        </a>
      </router-link>

      <router-link
        :to="getRouteName(macro.name)"
        custom
        v-slot="{ route, isActive, href, navigate }"
        v-for="macro in orderedMacros"
        :key="macro.name"
      >
        <a
          v-tippy="{ content: macro.name, placement: 'left' }"
          class="block relative w-full h-[40px] rounded mb-2 dark:text-black-400"
          :href="href"
          @click="
            (evt) => {
              navigate(evt)
              macroControl.updateCurrentPage(route.name)
            }
          "
          :class="
            macroControl.getClass(route.name) +
            (isActive ? 'text-primary bg-blue-100 dark:bg-black-600' : '')
          "
        >
          <MacroIcon :is-dark="isDark" :is-active="isActive" :macro="macro.alias" :class="isActive ? 'primary white' : 'gray'" class="text-lg w-[20px] absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
        </a>
      </router-link>

      <div class="border-t dark:border-t-gray-600" v-if="session"></div>

      <!-- <button
        v-if="session"
        v-tippy="{ content: 'Copilot', placement: 'left' }"
        :class="
          copilotSessionStore().isWidgetExpanded
            ? 'text-primary dark:text-white'
            : 'text-gray-700 dark:text-black-400'
        "
        @click="copilotSessionStore().toggleCopilotWidget"
        class="block relative w-full h-[40px] rounded mt-2 text-lg"
      >
        <Fa
          :icon="['fas', 'sparkles']"
          class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
        />
      </button> -->

      <router-link
        :to="{ name: 'one_on_one.export_preview', query: routeRedirection.query }"
        custom
        v-slot="{ href, navigate }"
      >
        <a
          v-tippy="{ content: 'Export 1on1 Session', placement: 'left' }"
          target="_blank"
          class="block relative w-full h-[40px] rounded dark:text-black-400"
          :href="href"
          @click="
            (evt) => {
              navigate(evt)
            }
          "
          v-if="session && session?.status != 'missed'"
        >
          <Fa
            :icon="['fal', 'download']"
            class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
          />
        </a>
      </router-link>
      <div v-if="session && useSubscription().hasSubscriptionTier(Tier.Advanced)" class="border-t dark:border-t-gray-600 pt-2">
        <CopilotChatButton @click="showCopilotChat = !showCopilotChat" />
      </div>
    </PerfectScrollbar>
    <AISuggestedFlowModal :session="session" v-if="session != null && authRole == OneOnOneUserRole.Leader && webRtcStatus == 'connected'" />
    <!-- CopilotChat Component - Draggable anywhere in the One-on-One view -->
    <div v-if="session && authOneOnOneUser">
      <CopilotChat v-show="showCopilotChat && oneOnOne" @close="showCopilotChat = false" :oneOnOne="oneOnOne"
        :session="session" :authOneOnOneUser="authOneOnOneUser" />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType, ref } from 'vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { useRoute } from 'vue-router'

// types
import type { Session } from '@/types/Session/Session'

// stores
import { oneOnOneStore } from '@/stores/one_on_one/one_on_one'
import { macrosStore } from '@/stores/macro/macros'
import { useThemeStore } from '@/stores/theme/theme'
import { aiInsightStore } from '@/stores/ai/ai_insight'
import { videoRoomStore } from '@/stores/video_room/video_room'
import { authStore } from '@/stores/auth'

// enums
import Model from '@/enum/modules/Model'
import MacroName from '@/enum/modules/macro/MacroName'
import Tier from '@/enum/modules/subscription/Tier'
import AiInsightType from '@/enum/modules/ai/AiInsightType'
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

// composables
import useMacroControl from '@/composables/utils/Session/useMacroControl'
import useSubscription from '@/composables/utils/Subscription/useSubscription'

// common components
import MacroIcon from '@/components/atomic-design/atoms/icons/oneOnOne/index.vue'

// relative components
import AISuggestedFlowModal from './components/AISuggestedFlowModal.vue'
import CopilotChatButton from '../../children/CopilotChat/components/Button.vue'
import CopilotChat from '../../children/CopilotChat/index.vue'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// state
const showCopilotChat = ref(false)

const macroControl = useMacroControl()
const routeRedirection = useRoute()
const route = useRoute()
const isDark = computed(() => useThemeStore().theme === 'dark')

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>
  },
  authOneOnOneUser: {
    type: Object as PropType<OneOnOneUser>,
  },
  authRole: {
    type: String,
  }
})

// computed
const webRtcStatus = computed(() => videoRoomStore().webrtc?.status)
const macros = computed(() => {
  const _ordered_macros = [
    MacroName.checkin,
    MacroName.agenda,
    MacroName.scoreboards,
    MacroName.top_priorities,
    MacroName.retro_stats,
    MacroName.coaching_log,
    MacroName.deep_work_zone,
    MacroName.frameworks,
    MacroName.room_history,
  ]

  // only GoTeam organization has access to LinkedIn Learning
  if (authStore().isCurrentOrganizationGoTeam) {
    _ordered_macros.push(MacroName.teramind)
    _ordered_macros.push(MacroName.linkedin_learning)
  }

  return macrosStore().entries.filter(
    (i) =>
      i.macroable_type === Model.OneOnOne &&
      i.macroable_id === parseInt(route.params.one_on_one_id as string)
  ).map(i => {
    let index = _ordered_macros.indexOf(i.name as MacroName)
    let alias = Object.keys(MacroName).find(key => MacroName[key as keyof typeof MacroName] === i.name)
    return {
      ...i,
      alias: alias || '',
      index
    }
  }).filter(i => i.index != -1 && i.is_enabled).sort((a, b) => a.index - b.index)
})
const aiInsight = computed(() => {
  return aiInsightStore().entries.find(
    (i) =>
      i.ai_insightable_id === props.session?.session_id &&
      i.ai_insightable_type === 'session' &&
      i.type === AiInsightType.MeetingFlowSuggestion
  )
})
const orderedMacros = computed(() => {
  if (!aiInsight.value || props.session?.meta?.meeting_flow_suggestion_status != 'active') return macros.value

  const result: any[] = []
  const _macros = JSON.parse(aiInsight.value?.content || '[]')

  _macros.forEach((macro: { macro: string; alias: string; reason: string }) => {
    const _macro = macros.value.find((i) => i.name === macro.macro)

    if (_macro?.is_enabled) {
      result.push({
        name: _macro.name,
        alias: macro.alias
      })
    }
  })

  return result
})

function getRouteName(macro: string) {
  switch (macro) {
    case MacroName.checkin:
      return { name: 'one_on_one.check_in', query: route.query }
    case MacroName.agenda:
      return { name: 'one_on_one.agendas', query: route.query }
    case MacroName.scoreboards:
      return { name: 'one_on_one.okrxs', query: route.query }
    case MacroName.top_priorities:
      return { name: 'one_on_one.task_priorities', query: route.query }
    case MacroName.retro_stats:
      return { name: 'one_on_one.retrospective_stats', query: route.query }
    case MacroName.coaching_log:
      return { name: 'one_on_one.coaching', query: route.query }
    case MacroName.frameworks:
      return { name: 'one_on_one.frameworks', query: route.query }
    case MacroName.deep_work_zone:
      return { name: 'one_on_one.deep_work_zone', query: route.query }
    case MacroName.room_history:
      return { name: 'one_on_one.histories', query: route.query }
    case MacroName.teramind:
      return { name: 'one_on_one.teramind', query: route.query }
    case MacroName.linkedin_learning:
      return { name: 'one_on_one.linkedin_learning', query: route.query } 
  }
  return ''
}

watch(
  () => route.params.one_on_one_id,
  () => {
    // @ts-ignore
    oneOnOneStore().isExportPdfExpanded = false
  }
)
</script>
