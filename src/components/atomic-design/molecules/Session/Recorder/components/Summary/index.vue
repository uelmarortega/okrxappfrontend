<template>
  <div>
    <div v-if="isLoading" class="pt-5 w-full">
      <LoaderPlaceholder />
    </div>

    <div v-else-if="summaryOverview">
      <div v-if="summaryOverview" class="rounded border p-3 mb-3 dark:border-gray-600 dark:text-black-400">
        <div class="mb-3">
          <Fa class="text-primary mr-2 dark:text-white" :icon="['fas', 'file-lines']" />
          <span class="font-bold dark:text-black-400">
            Overview
          </span>
        </div>
        {{ summaryOverview }}
      </div>

      <div v-if="keyInsights.length > 0" class="rounded border p-3 mb-3 dark:border-gray-600 dark:text-black-400">
        <div class="mb-3">
          <Fa class="text-primary mr-2 dark:text-white" :icon="['fas', 'key']" />
          <span class="font-bold dark:text-black-400">
            Key Insights
          </span>
        </div>
        <ol class="list-disc pl-4">
          <li v-for="(key_insight, index) in keyInsights" :key="index">
            {{ key_insight }}
          </li>
        </ol>
      </div>

      <div v-if="actionItems.length > 0" class="rounded border p-3 mb-3 dark:border-gray-600 dark:text-black-400">
        <div class="mb-3">
          <Fa class="text-primary mr-2 dark:text-white" :icon="['fas', 'bolt']" />
          <span class="font-bold dark:text-black-400">
            Action Items
          </span>
        </div>
        <ol class="list-disc pl-4">
          <li v-for="(action_item, index) in actionItems" :key="index">
            {{ action_item }}
          </li>
        </ol>
      </div>
    </div>
    <div v-else>
      <div class="text-gray-400 text-center dark:text-black-400">No Summary.</div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue';

// types
import type { Session } from '@/types/Session/Session';

// enums
import AiInsightType from '@/enum/modules/ai/AiInsightType';

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight';

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// refs
const isLoading = ref(true)

// computed
const aiInsight = computed(() => aiInsightStore().entries.find(i => i.type == AiInsightType.SessionSummary && i.ai_insightable_type == 'session' && i.ai_insightable_id == props.session.session_id))
const summaryOverview = computed(() => JSON.parse(aiInsight.value?.content || '{}')?.overview)
const keyInsights = computed(() => JSON.parse(aiInsight.value?.content || '{}')?.key_insights || [])
const actionItems = computed(() => JSON.parse(aiInsight.value?.content || '{}')?.action_items || [])

// functions
function fetch() {
  isLoading.value = true
  aiInsightStore().get({
    params: {
      ai_insightable_type: 'session',
      ai_insightable_id: props.session.session_id,
      type: AiInsightType.SessionSummary
    },
    use_fetch_history: true
  })
    .then(() => {
      isLoading.value = false
    })
}

onMounted(() => {
  fetch()
})
</script>