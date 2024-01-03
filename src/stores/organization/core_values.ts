import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const coreValueStore = defineStore('core_value', () => {
  const crud = useCrud({
    resource: {
      identifier: 'core_value_id',
      path: 'core_values'
    },
    allowComplexProps: true,
    seedRelatedModels: null
  })

  return {
    ...crud
  }
})
