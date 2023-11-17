<template>
  <PerfectScrollbar class="!absolute w-full h-full p-3">
    <div class="text-sm mb-3 font-semibold text-gray-500">Reporters</div>
    <Reporter class="mb-2 bg-white border" :reportOut="reportOut" :report-out-reporter="report_out_reporter"
      v-for="report_out_reporter in parentReporters" :key="report_out_reporter.report_out_reporter_id" />
  </PerfectScrollbar>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, onMounted } from 'vue'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

// types
import type { ReportOut } from '@/types/ReportOut/ReportOut'
import { reportOutReporterStore } from '@/stores/report_out/report_out_reporter'

// relative components
import Reporter from './components/Reporter.vue'
import { sessionStore } from '@/stores/session/session'
import { authStore } from '@/stores/auth'

const props = defineProps({
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true
  }
})

// computed
const reportOutReporters = computed(() => reportOutReporterStore().entries.filter((i) => i.report_out_id === props.reportOut.report_out_id))
const parentReporters = computed(() => reportOutReporters.value.filter((i) => i.parent_id === null))

onMounted(() => {
  if (!sessionStore().meta?.report_out_reporter_id && reportOutReporters.value.length > 0) {
    const reporter = reportOutReporters.value.find((i) => i.reporter_type == 'user' && i.reporter_id == authStore().user?.user_id)
    sessionStore().setMeta({ report_out_reporter_id: reporter?.report_out_reporter_id || reportOutReporters.value[0]?.report_out_reporter_id })
  }
})
</script>
