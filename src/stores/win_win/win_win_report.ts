import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { userStore } from '../user'

export const winWinReportStore = defineStore('win_win_report', () => {
  const crud = useCrud({
    resource: {
      identifier: 'win_win_report_id',
      path: 'win_win_reports'
    },
    allowComplexProps: ['schedule'],
    seedRelatedModels: (win_win_report) => {
      if (win_win_report.user) {
        userStore().insert(win_win_report.user)
      }
      if (win_win_report.facilitator) {
        userStore().insert(win_win_report.facilitator)
      }
    }
  })

  return {
    ...crud
  }
})

