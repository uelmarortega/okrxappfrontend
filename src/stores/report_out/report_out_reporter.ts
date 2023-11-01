import useCrud from '@/composables/pinia/useCrud'
import type { ReportOutReporter } from '@/types/ReportOut/ReportOutReporter'
import { defineStore } from 'pinia'
import { departmentStore } from '../department/department'
import { huddleStore } from '../huddle/huddle'
import { userStore } from '../user'
import useReportOutReporterSelector from '@/composables/utils/ReportOut/useReportOutReporterSelector'

export const reportOutReporterStore = defineStore('report_out_reporter', () => {
  const crud = useCrud({
    resource: {
      identifier: 'report_out_reporter_id',
      path: 'report_out_reporters'
    },
    allowComplexProps: ['author'],
    seedRelatedModels: (report_out_reporter) => {
      if (report_out_reporter.department) {
        departmentStore().insert(report_out_reporter.department)
      }
      if (report_out_reporter.huddle) {
        huddleStore().insert(report_out_reporter.huddle)
      }
      if (report_out_reporter.user) {
        userStore().insert(report_out_reporter.user)
      }
    }
  })

  return {
    ...crud,
    entries: crud.entries.value as ReportOutReporter[],
    ...useReportOutReporterSelector(crud),
  }
})

