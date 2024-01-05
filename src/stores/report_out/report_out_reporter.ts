import useCrud from '@/composables/pinia/useCrud'
import type { ReportOutReporter } from '@/types/ReportOut/ReportOutReporter'
import { defineStore } from 'pinia'
import { departmentStore } from '../department/department'
import { huddleStore } from '../huddle/huddle'
import { userStore } from '../user'
import useReportOutReporterSelector from '@/composables/utils/ReportOut/useReportOutReporterSelector'
import { reportOutStore } from './report_out'
import { reportOutWinStore } from './report_out_win'
import type { Channel } from 'laravel-echo'
import type { Ref } from 'vue'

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
      if (report_out_reporter.report_out) {
        reportOutStore().insert(report_out_reporter.report_out)
      }
      if (report_out_reporter.report_out_win) {
        reportOutWinStore().insert(report_out_reporter.report_out_win)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
      .listen('.reportOutReporter.created', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.reportOutReporter.updated', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.reportOutReporter.deleted', (e: { model: any }) => {
        crud.remove(e.model)
      })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<ReportOutReporter[]>,
    ...useReportOutReporterSelector(),
    listen
  }
})
