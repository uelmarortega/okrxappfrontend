import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

// types
import type { Form } from '@/types/Form/Form'

export const formStore = defineStore('form', () => {
  const crud = useCrud({
    resource: {
      identifier: 'form_id',
      path: 'forms'
    },
    seedRelatedModels: (form) => {
      // 
    }
  })

  return {
    ...crud,
    entries: crud.entries.value as Form[],
  }
})

