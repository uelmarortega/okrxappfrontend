import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const reportOutStore = defineStore('report_out', () => {
  const crud = useCrud({
    resource: {
      identifier: 'report_out_id',
      path: 'report_outs'
    },
    allowComplexProps: ['author'],
    seedRelatedModels: null
  })

  return {
    ...crud
  }
})

