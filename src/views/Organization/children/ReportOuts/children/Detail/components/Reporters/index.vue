<template>
  <PerfectScrollbar class="!absolute w-full h-full p-3">
    <div class="text-sm mb-3 font-semibold text-gray-500">Reporters</div>
    <Reporter
      class="mb-2 bg-white border"
      :reportOut="reportOut"
      :report-out-reporter="report_out_reporter"
      v-for="report_out_reporter in reportOutReporters"
      :key="report_out_reporter.report_out_reporter_id"
    />
  </PerfectScrollbar>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// types
import type { ReportOut } from '@/types/ReportOut/ReportOut'
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter'

// relative components
import Reporter from './components/Reporter.vue'

const props = defineProps({
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true
  }
})

// computed
const reportOutReporters = computed(() =>
  reportOutReporterStore().entries.filter(
    (i) => i.report_out_id === props.reportOut.report_out_id && i.parent_id === null
  )
)
</script>
