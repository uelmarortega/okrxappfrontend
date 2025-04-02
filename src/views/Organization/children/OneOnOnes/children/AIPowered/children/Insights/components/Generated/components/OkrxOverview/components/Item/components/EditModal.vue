<template>
  <div>
    <Button @click="edit" size="xs" color="light" class="rounded-md dark:!bg-black-600 dark:focus:ring-0">
      <Fa :icon="['fal', 'pen']" class="mr-1"></Fa> Edit
    </Button>

    <Modal ref="modal">
      <div class="w-[60rem] bg-white rounded dark:bg-black-700">
        <div class="rounded-t bg-gray-50 p-4 flex justify-between items-center border-b dark:border-b-gray-600 dark:bg-black-700">
          <div>
            <h1 class="text-gray-700 text-md font-medium leading-normal dark:text-white">Edit Insight</h1>
          </div>
          <div>
            <button
              type="button"
              class="outline-none ring-0 focus:outline-none"
              @click.prevent="hide"
            >
              <Fa :icon="['fal', 'times']" class="ml-auto cursor-pointer dark:text-black-400" />
            </button>
          </div>
        </div>
        <div class="p-3">
          <div class="mb-3">
            <div class="font-semibold text-sm mb-1 dark:text-black-400">Current Insight</div>
            <Textarea
              v-if="role == OneOnOneUserRole.Member"
              v-model="memberInsight"
              rows="2"
              debounce="500"
              autoResize
            />
            <Textarea v-else v-model="leaderInsight" rows="2" debounce="500" autoResize />
          </div>
          <div v-if="isPromptCustomizable" class="mb-3">
            <div class="font-semibold text-sm mb-1 dark:text-black-400">Prompt</div>
            <div class="p-2 bg-primary text-white rounded">
              <Textarea
                v-if="isCustomizingPrompt"
                class="mb-2"
                v-model="prompt"
                rows="1"
                debounce="500"
                autoResize
              />
              <div v-else class="whitespace-pre-line">
                {{ aiInsight.prompt }}
              </div>

              <div class="flex justify-end">
                <button
                  @click="isCustomizingPrompt = true"
                  v-if="!isCustomizingPrompt"
                  class="bg-white !text-primary px-2 py-1 text-sm rounded"
                  size="sm"
                >
                  <Fa :icon="['fal', 'pen']" /> Customize
                </button>
                <button
                  v-else
                  :disabled="isGeneratingInsightPreview"
                  @click="generatePromptResultPreview"
                  class="bg-white !text-primary px-2 py-1 text-sm rounded inline-flex items-center"
                  size="sm"
                >
                  <LottieAnimation
                    v-if="isGeneratingInsightPreview"
                    path="/json/ai_powered/ai-icon.json"
                    :customClass="'!w-[15px] animate-pulse mr-1'"
                    :loop="true"
                    :autoplay="true"
                  />
                  <Fa v-else :icon="['fas', 'sparkles']" class="mr-1" />
                  Test Prompt
                </button>
              </div>
            </div>
          </div>
        </div>
        <div v-if="newInsightPreview" class="p-3 border-t bg-gray-200 dark:border-t-gray-600">
          <div>
            <div class="font-semibold text-sm mb-1 dark:text-black-400">AI Insight Preview</div>
            <Textarea v-model="newInsightPreview" rows="2" debounce="500" autoResize />
          </div>
        </div>
        <div class="border-t flex gap-y-4 p-2 justify-end dark:border-t-gray-600">
          <button @click="hide" :disabled="form.busy" class="text-danger mr-3">Discard</button>
          <Button @click="submit" :disabled="form.busy">
            <div class="flex items-center">
              <Spinner color="purple" v-if="form.busy" class="mr-2" />
              Apply Changes
            </div>
          </Button>
        </div>
      </div>
    </Modal>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'
import { Button, Spinner } from 'flowbite-vue';

// enums
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

// custom types
import type { AiInsight } from '@/types/AI/AiInsight'

// store
import { aiInsightStore } from '@/stores/ai/ai_insight'
import { authStore } from '@/stores/auth'

// common components
import Modal from '@/components/atomic-design/molecules/Modal.vue'
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'
import LottieAnimation from '@/components/atomic-design/atoms/LottieAnimation.vue'
import usePermission from '@/composables/usePermission'

const props = defineProps({
  aiInsight: {
    type: Object as PropType<AiInsight>,
    required: true
  },
  role: {
    type: String as PropType<OneOnOneUserRole>,
    required: true
  },
})

// refs
const modal = ref<typeof Modal>()
const leaderInsight = ref()
const memberInsight = ref()
const prompt = ref()
const newInsightPreview = ref()
const isCustomizingPrompt = ref(false)
const isGeneratingInsightPreview = ref(false)
const form = ref(
  new Form({
    content: null,
    prompt: null
  })
)

// computed
const content = computed(() => JSON.parse(props.aiInsight.content))
const isPromptCustomizable = computed(
  () =>
    props.aiInsight.prompt != null &&
    ((usePermission().isAdmin() && authStore().currentOrganization?.organization_id == 1) ||
      authStore().user?.email == 'matt@go.team')
)

// functions
function edit() {
  fill()
  isCustomizingPrompt.value = false
  isGeneratingInsightPreview.value = false
  newInsightPreview.value = null
  modal.value?.show()
}
function fill() {
  leaderInsight.value = content.value?.leader_insight
  memberInsight.value = content.value?.team_member_insight
  prompt.value = props.aiInsight.prompt
}
function hide() {
  modal.value?.hide()
}
function submit() {
  form.value.content = JSON.stringify({
    ...content.value,
    leader_insight: props.role == OneOnOneUserRole.Member ? leaderInsight.value : (newInsightPreview.value || leaderInsight.value),
    team_member_insight: props.role == OneOnOneUserRole.Member ? (newInsightPreview.value || memberInsight.value) : memberInsight.value
  })
  form.value.prompt = prompt.value

  aiInsightStore()
    .patch(props.aiInsight.ai_insight_id, form.value)
    .then(() => {
      hide()
    })
}
function generatePromptResultPreview() {
  isGeneratingInsightPreview.value = true
  aiInsightStore()
    .generatePromptResultPreview(props.aiInsight.ai_insight_id, prompt.value)
    .then((data: any) => {
      const result = JSON.parse(data.result)
      if (props.role == OneOnOneUserRole.Member) {
        newInsightPreview.value = result.team_member_insight
      } else {
        newInsightPreview.value = result.leader_insight
      }
    })
    .finally(() => {
      isGeneratingInsightPreview.value = false
    })
}
</script>
