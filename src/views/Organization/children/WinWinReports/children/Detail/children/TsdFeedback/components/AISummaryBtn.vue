<template>
  <div>
    <Button v-if="!sessionMeta?.tsd_feedback_ai_summary_status" @click="generateAISummary" size="sm">
      <Fa :icon="['fal', 'wand-sparkles']" class="mr-1" /> Generate AI Summary
    </Button>
    <div
      v-else-if="sessionMeta?.tsd_feedback_ai_summary_status == 'in-progress'"
      class="animate-pulse text-sm dark:text-white"
    >
      <Fa :icon="['fal', 'wand-sparkles']" class="mr-1" /> Generating AI Summary...
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType } from 'vue'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import type { Session } from '@/types/Session/Session'

// stores
import { tsdFeedbackStore } from '@/stores/tsd_feedback/tsd_feedback'

// common components
import Button from '@/components/atomic-design/atoms/Button.vue'
import { useRouter } from 'vue-router'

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

const router = useRouter()

// computed
const sessionMeta = computed(() => props.session.meta)

// functions
function generateAISummary() {
  tsdFeedbackStore().generateAISummary(props.winWinReport.tsd_feedback_id, props.session.session_id)
}

watch(() => sessionMeta.value?.tsd_feedback_ai_summary_status, () => {
  if (sessionMeta.value?.tsd_feedback_ai_summary_status == 'completed') {
    router.push({ name: 'win_win_report.tsd_feedback.ai_summary' })
  }
})
</script>
