import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

// types
import type { TsdFeedbackForm } from '@/types/TsdFeedback/TsdFeedbackForm'
import { formStore } from '../form/form'
import { tsdFeedbackFormUserStore } from './tsd_feedback_form_user'
import type { Ref } from 'vue'

export const tsdFeedbackFormStore = defineStore('tsd_feedback_form', () => {
  const crud = useCrud({
    resource: {
      identifier: 'tsd_feedback_form_id',
      path: 'tsd_feedback_forms'
    },
    seedRelatedModels: (tsd_feedback_form) => {
      if (tsd_feedback_form.form) {
        formStore().insert(tsd_feedback_form.form)
      }
      if (tsd_feedback_form.tsd_feedback_form_users) {
        tsdFeedbackFormUserStore().merge(tsd_feedback_form.tsd_feedback_form_users)
      }
    }
  })

  return {
    ...crud,
    entries: crud.entries as Ref<TsdFeedbackForm[]>
  }
})
