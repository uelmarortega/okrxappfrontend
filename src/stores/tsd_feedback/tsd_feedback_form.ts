// npm dependencies
import { defineStore } from 'pinia'
import axios from 'axios'

// composables
import useCrud from '@/composables/pinia/useCrud'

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

  // functions
  function duplicate(tsd_feedback_form_id: Number) {
    return new Promise((resolve, reject) => {
      axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/tsd_feedback_forms/${tsd_feedback_form_id}/duplicate`)
      .then(({ data: {data} }) => {
        crud.insert(data)
        resolve(data)
      })
      .catch(reject)
    })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<TsdFeedbackForm[]>,
    duplicate
  }
})
