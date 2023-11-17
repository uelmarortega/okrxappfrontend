// npm dependencies
import { defineStore } from 'pinia'

// composables
import useCrud from '@/composables/pinia/useCrud'
import useFormFieldSelector from '@/composables/utils/Form/useFormFieldSelector'

// stores
import { formResponseStore } from './form_response'

// types
import type { FormField } from '@/types/Form/FormField'
import type { Channel } from 'laravel-echo'

export const formFieldStore = defineStore('form_field', () => {
  const crud = useCrud({
    resource: {
      identifier: 'form_field_id',
      path: 'form_fields'
    },
    allowComplexProps: ['meta_data'],
    seedRelatedModels: (form_field) => {
      if (form_field.form_responses) {
        formResponseStore().merge(form_field.form_responses)
      }
      if (form_field.auth_form_response) {
        formResponseStore().insert(form_field.auth_form_response)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
      .listen('.formField.created', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.formField.updated', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.formField.deleted', (e: { model: any }) => {
        crud.delete(e.model)
      })
  }

  return {
    ...crud,
    entries: crud.entries.value as FormField[],
    ...useFormFieldSelector(),
    listen
  }
})
