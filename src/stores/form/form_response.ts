// npm dependencies
import { defineStore } from 'pinia'

// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { FormResponse } from '@/types/Form/FormResponse'

export const formResponseStore = defineStore('form_response', () => {
  const crud = useCrud({
    resource: {
      identifier: 'form_response_id',
      path: 'form_responses',
    },
  })

  return {
    ...crud,
    entries: crud.entries.value as FormResponse[],
  }
})

