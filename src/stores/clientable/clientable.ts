import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

// types
import type { Clientable } from '@/types/Clientable/Clientable'
import { organizationStore } from '../organization/organization'

export const clientableStore = defineStore('clientable', () => {
  const crud = useCrud({
    resource: {
      identifier: 'clientable_id',
      path: 'clientables'
    },
    allowComplexProps: false,
    seedRelatedModels: (clientable) => {
      if (clientable.client) {
        organizationStore().insert(clientable.client)
      }
    }
  })

  return {
    ...crud,
    entries: crud.entries.value as Clientable[]
  }
})
