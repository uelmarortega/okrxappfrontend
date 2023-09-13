import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const winWinReportStore = defineStore('win_win_report', () => {
  const crud = useCrud({
    resource: {
      identifier: 'win_win_report_id',
      path: 'win_win_reports'
    },
    allowComplexProps: true,
    seedRelatedModels: null
  })

  return {
    ...crud
  }
})

