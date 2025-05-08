<template>
  <div class="flex flex-col space-y-5">
    <GeneralInfo :win-win-report="winWinReport" isExport />
    <Teramind :win-win-report="winWinReport" isExport />
    <Feedback :win-win-report="winWinReport" isExport />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { watch, type PropType } from 'vue'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'

// components
import Teramind from './components/Teramind.vue';
import GeneralInfo from './components/GeneralInfo.vue';
import Feedback from './components/Feedback.vue';
import { tsdFeedbackFormStore } from '@/stores/tsd_feedback/tsd_feedback_form';
import { winWinReportStore } from '@/stores/win_win/win_win_report';

const props = defineProps({
  winWinReport: {
    type: Object as PropType<WinWinReport>,
    required: true
  },
})

async function fetch() {
  await tsdFeedbackFormStore().get({
    params: {
      tsd_feedback_id: props.winWinReport.tsd_feedback_id,
      is_auto_assign_client: 1,
      eager_loads: ['form.formFields.formResponses']
    },
    use_fetch_history: true
  })
}

async function fetchNextCoachingSession() {
  await winWinReportStore().get({
    params: {
      parent_id: props.winWinReport.win_win_report_id,
      eager_loads: ['schedule']
    }
  })
}

watch(
  () => props.winWinReport.win_win_report_id,
  () => {
    fetch()
    fetchNextCoachingSession()
  },
  { immediate: true }
)
</script>