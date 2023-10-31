import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

// types
import type { TsdFeedbackForm } from '@/types/TsdFeedback/TsdFeedbackForm'
import { formStore } from '../form/form'

export const tsdFeedbackFormStore = defineStore('tsd_feedback_form', () => {
  const crud = useCrud({
    resource: {
      identifier: 'tsd_feedback_form_id',
      path: 'tsd_feedback_forms'
    },
    seedRelatedModels: (tsd_feedback_form) => {
      if (tsd_feedback_form.form) {
        console.log('tsd_feedback_form.form', tsd_feedback_form.form)
        formStore().insert(tsd_feedback_form.form)
      }
    }
  })

  return {
    ...crud,
    entries: crud.entries.value as TsdFeedbackForm[],
  }
})

