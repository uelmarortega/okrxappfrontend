<template>
  <div>
    <LoaderPlaceholder v-if="!isLoaded" />
    <div v-else>
      <VueMarkdown class="message-content ProseMirror dark:text-black-400" :source="aiSummary || ''" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType, ref, watch } from 'vue'
import VueMarkdown from 'vue-markdown-render'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import type { Session } from '@/types/Session/Session'
import AiInsightType from '@/enum/modules/ai/AiInsightType'

// stores
import { aiInsightStore } from '@/stores/ai/ai_insight'

// common components
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

// states
const isLoaded = ref(false)

// computed
const aiSummary = computed(
  () =>
    aiInsightStore().entries.find(
      (i) =>
        i.ai_insightable_id == props.session.session_id &&
        i.ai_insightable_type == 'session' &&
        i.type == AiInsightType.TsdFeedbackAISummary
    )?.content
)

// methods
async function fetch() {
  aiInsightStore().get({
    params: {
      ai_insightable_id: props.session.session_id,
      ai_insightable_type: 'session',
      type: AiInsightType.TsdFeedbackAISummary,
      not_paginated: true
    },
    use_fetch_history: true
  })

  isLoaded.value = true
}

watch(
  () => props.winWinReport.win_win_report_id,
  () => {
    fetch()
  },
  { immediate: true }
)
</script>
