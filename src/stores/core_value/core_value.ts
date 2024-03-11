import useCrud from '@/composables/pinia/useCrud'
import type { CoreValue } from '@/types/CoreValue/CoreValue'
import { defineStore } from 'pinia'
import type { Ref } from 'vue'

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
    ...crud,
    entries: crud.entries as Ref<CoreValue[]>,
  }
})
