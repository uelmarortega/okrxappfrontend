import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const okrxStore = defineStore('okrx', () => {
  const crud = useCrud({
    resource: {
      identifier: 'okrx_id',
      path: 'api/okrxs'
    },
    seedRelatedModels: null
  })

  return {
    ...crud
  }
})
