import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

// types
import type { TsdFeedback } from '@/types/TsdFeedback/TsdFeedback'

export const tsdFeedbackStore = defineStore('tsd_feedback', () => {
  const crud = useCrud({
    resource: {
      identifier: 'tsd_feedback_id',
      path: 'tsd_feedbacks'
    },
    seedRelatedModels: (tsd_feedback) => {
      // 
    }
  })

  return {
    ...crud,
    entries: crud.entries.value as TsdFeedback[],
  }
})

