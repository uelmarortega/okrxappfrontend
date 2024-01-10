import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

// types
import type { Clientable } from '@/types/Clientable/Clientable'

export const clientableStore = defineStore('clientable', () => {
  const crud = useCrud({
    resource: {
      identifier: 'clientable_id',
      path: 'clientables'
    },
    allowComplexProps: false,
    seedRelatedModels: null
  })

  return {
    ...crud,
    entries: crud.entries.value as Clientable[]
  }
})
