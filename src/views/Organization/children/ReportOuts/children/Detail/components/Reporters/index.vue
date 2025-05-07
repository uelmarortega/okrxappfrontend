<template>
  <div class="h-full flex flex-col dark:bg-black-900">
    <div class="grow relative">
      <PerfectScrollbar class="!absolute w-full h-full p-3">
        <div class="text-sm mb-3 font-semibold text-gray-500 dark:text-black-400">Reporters</div>
        <Reporter class="mb-2 bg-white dark:bg-black-900 border dark:border-gray-600" :reportOut="reportOut" :report-out-reporter="report_out_reporter"
          v-for="report_out_reporter in parentReporters" :key="report_out_reporter.report_out_reporter_id" />
      </PerfectScrollbar>
    </div>
    <div v-if="isInControlView" class="bg-warning text-white p-3 cursor-pointer" @click="toggleControlView">
      <Fa :icon="['fal', 'triangle-exclamation']" class="mr-2 dark:text-black-400" /> You are in control view.
      <b>Exit control view</b>
    </div>
  </div>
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
import type { ReportOutReporter } from '@/types/ReportOut/ReportOutReporter'
import { sessionAttendanceStore } from '@/stores/session/session_attendance'

const props = defineProps({
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true
  }
})

// computed
const reportOutReporters = computed(() => reportOutReporterStore().entries.filter((i) => i.report_out_id === props.reportOut.report_out_id).sort((a, b) => a.order - b.order))
const parentReporters = computed(() => reportOutReporters.value.filter((i) => i.parent_id === null))
const isInControlView = computed(() => sessionAttendanceStore().authSessionAttendance?.meta?.is_in_control_view)

// methods
function expandParentNode(report_out_reporter: ReportOutReporter) {
  if (report_out_reporter.parent_id) {
    const parent = reportOutReporters.value.find((i) => i.report_out_reporter_id === report_out_reporter.parent_id)
    if (parent) {
      const form = new Form({
        is_expanded: true
      })
      reportOutReporterStore().patch(parent.report_out_reporter_id, form)
      expandParentNode(parent)
    }
  }
}
function toggleControlView() {
  const form = new Form({
    meta: {
      is_in_control_view: false
    }
  })
  sessionAttendanceStore().patch(
    sessionAttendanceStore().authSessionAttendance?.session_attendance_id || 0,
    form,
    null,
    true
  )
}

onMounted(() => {
  sessionStore().reset()
  if (!sessionStore().meta?.report_out_reporter_id && reportOutReporters.value.length > 0) {
    const reporter = reportOutReporters.value.find((i) => i.reporter_type == 'user' && i.reporter_id == authStore().user?.user_id)
    sessionStore().setMeta({ report_out_reporter_id: reporter?.report_out_reporter_id || reportOutReporters.value[0]?.report_out_reporter_id })

    expandParentNode(reporter || reportOutReporters.value[0])
  }
})
</script>
