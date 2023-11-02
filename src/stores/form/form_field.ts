// npm dependencies
import { defineStore } from 'pinia'

// composables
import useCrud from '@/composables/pinia/useCrud'
import useFormFieldSelector from '@/composables/utils/Form/useFormFieldSelector'

// types
import type { FormField } from '@/types/Form/FormField'
import { formResponseStore } from './form_response'

export const formFieldStore = defineStore('form_field', () => {
  const crud = useCrud({
    resource: {
      identifier: 'form_field_id',
      path: 'form_fields',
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

  return {
    ...crud,
    entries: crud.entries.value as FormField[],
    ...useFormFieldSelector(crud),
  }
})

