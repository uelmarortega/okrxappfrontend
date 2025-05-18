<template>
  <div>
    <div class="flex items-center mb-3">
      <div class="mr-auto">
        <div class="flex items-center font-semibold dark:text-black-400">
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse dark:text-white" /> Key
          Insights
        </div>
      </div>

      <!-- Edit and Action Buttons -->
      <div v-if="oneOnOneUser">
        <Button v-if="!isEditing" @click="startEditing" size="xs" color="light" class="rounded-md dark:!bg-black-600 dark:focus:ring-0">
          <Fa :icon="['fal', 'pen']" class="mr-1"></Fa> Edit
        </Button>
        <div v-if="isEditing" class="flex space-x-2">
          <Button @click="cancelEdit" size="xs" color="light" class="rounded-md dark:!bg-black-600 dark:focus:ring-0">Cancel</Button>
          <Button @click="saveEdit" :disabled="!isChanged" size="xs" color="default" class="rounded-md dark:border dark:!border-gray-600">
            <span class="inline-flex items-center">
              Save
              <Spinner color="purple" v-if="isSaving" class="ml-1" size="3" />
            </span>
          </Button>
        </div>
      </div>
    </div>

    <!-- Render Key Insights based on User Role -->
    <ol v-if="oneOnOneUser?.role == OneOnOneUserRole.Member" class="list-disc mt-1 mb-5 text-base dark:text-black-400">
      <!-- Display 'Strengths' and 'Opportunities' for Members -->
      <div class="mb-3" v-for="sectionKey in ['strengths', 'opportunities']" :key="sectionKey">
        <div class="font-bold dark:text-black-400">{{ capitalize(sectionKey) }}:</div>
        <ol class="list-disc pl-10 dark:text-black-400" v-if="!isEditing">
          <li v-for="(item, index) in keyInsight[sectionKey]" :key="index" class="text-base">
            {{ item }}
          </li>
        </ol>
        <ol class="list-disc pl-10 dark:text-black-400" v-else>
          <li v-for="(topic, index) in form.content[sectionKey]" :key="index" class="text-base">
            <Textarea
              :key="index"
              v-model="form.content[sectionKey][index]"
              rows="1"
              class="mt-1"
            />
          </li>
        </ol>
      </div>
    </ol>

    <div v-else>
      <ol class="list-disc mt-1 text-base dark:text-black-400">
        <!-- Display 'Performance', 'Morale', and 'Additional Information' for non-members -->
        <div
          class="mb-3"
          v-for="sectionKey in [
            'performance',
            'morale',
            'okrx_scoreboard_insights',
            'additional_information'
          ]"
          :key="sectionKey"
        >
          <div class="font-bold">{{ capitalize(sectionKey) }}:</div>
          <ol class="list-disc pl-10 dark:text-black-400" v-if="!isEditing">
            <li v-for="(item, index) in keyInsight[sectionKey]" :key="index" class="text-base">
              {{ item }}
            </li>
          </ol>
          <ol class="list-disc pl-10" v-else>
            <li v-for="(topic, index) in form.content[sectionKey]" :key="index" class="text-base">
              <Textarea
                :key="index"
                v-model="form.content[sectionKey][index]"
                rows="1"
                class="mt-1"
              />
            </li>
          </ol>
        </div>
      </ol>
      <div
        v-if="aiCoachingForLeader"
        class="rounded border border-[#6e3cfd] flex p-4 bg-[#6e3cfd17] mt-3 dark:border-gray-600"
      >
        <div>
          <Fa :icon="['fal', 'wand-sparkles']" class="text-primary mr-3 animate-pulse dark:text-white" />
        </div>
        <div>
          <div class="font-semibold dark:text-black-400">AI Coaching</div>
          <div class="dark:text-black-400">
            {{ aiCoachingForLeader }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
// npm dependencies
import { ref, computed, type PropType } from 'vue'
import { Button, Spinner } from 'flowbite-vue'

// enums
import AiInsightType from '@/enum/modules/ai/AiInsightType'
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

// types
import type { AiInsight } from '@/types/AI/AiInsight'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// store
import { aiInsightStore } from '@/stores/ai/ai_insight'

// common components
import Textarea from '@/components/atomic-design/atoms/Textarea.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  aiInsights: {
    type: Array as PropType<AiInsight[]>,
    required: true
  },
  oneOnOneUser: {
    type: Object as PropType<OneOnOneUser>
  }
})

// editable form with initial data
const aiInsight = computed(() => props.aiInsights.find((i) => i.type == AiInsightType.KeyInsights))
const aiCoachingForLeader = computed(() => {
  const content = JSON.parse(aiInsight.value?.content || '') || {}
  return content.ai_coaching_for_leader
})

const form = ref<Form>(
  new Form({
    content: {
      strengths: [],
      opportunities: [],
      performance: [],
      morale: [],
      okrx_scoreboards_insights: [],
      additional_information: []
    }
  })
)

const originalContent = ref({
  strengths: [],
  opportunities: [],
  performance: [],
  morale: [],
  okrx_scoreboards_insights: [],
  additional_information: []
})

const isEditing = ref(false)
const isSaving = ref(false)

const isChanged = computed(() => {
  return JSON.stringify(form.value.content) !== JSON.stringify(originalContent.value)
})

const keyInsight = computed(() => {
  return JSON.parse(aiInsight.value?.content || '')
})

function capitalize(str: string) {
  return str
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function startEditing() {
  if (aiInsight.value) {
    const content = JSON.parse(aiInsight.value?.content || '') || {}
    form.value.content = { ...content } // Deep copy to form for editing
    originalContent.value = JSON.parse(JSON.stringify(content)) // Store original for cancel/revert
  }
  isEditing.value = true
}

function cancelEdit() {
  form.value.content = JSON.parse(aiInsight.value?.content || '{}')
  isEditing.value = false
}

function saveEdit() {
  if (isChanged.value && aiInsight.value) {
    isSaving.value = true

    const contentString = JSON.stringify(form.value.content)
    //re-init form due to stringify
    const concatenation = ref<Form>(
      new Form({
        content: contentString
      })
    )
    aiInsightStore()
      .patch(aiInsight.value.ai_insight_id, concatenation.value)
      .then(() => {
        originalContent.value = { ...form.value.content }

        setTimeout(() => {
          isEditing.value = false
          isSaving.value = false
        }, 500)
      })
  }
}
</script>
