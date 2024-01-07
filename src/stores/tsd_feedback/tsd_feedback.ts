import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

// types
import type { TsdFeedback } from '@/types/TsdFeedback/TsdFeedback'
import { tsdFeedbackFormStore } from './tsd_feedback_form'
import type { Ref } from 'vue'

export const tsdFeedbackStore = defineStore('tsd_feedback', () => {
  const crud = useCrud({
    resource: {
      identifier: 'tsd_feedback_id',
      path: 'tsd_feedbacks'
    },
    seedRelatedModels: (tsd_feedback) => {
      if (tsd_feedback.tsd_feedback_forms) {
        tsdFeedbackFormStore().merge(tsd_feedback.tsd_feedback_forms)
      }
    }
  })

  return {
    ...crud,
    entries: crud.entries as Ref<TsdFeedback[]>
  }
})
