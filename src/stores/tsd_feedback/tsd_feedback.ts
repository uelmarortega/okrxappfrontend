import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

// types
import type { TsdFeedback } from '@/types/TsdFeedback/TsdFeedback'
import { tsdFeedbackFormStore } from './tsd_feedback_form'
import type { Ref } from 'vue'
import axios from 'axios'
import { sessionStore } from '../session/session'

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

  // actions
  function generateAISummary(tsd_feedback_id: number, session_id: number) {
    return new Promise((resolve, reject) => {
      const session = sessionStore().entries.find((i) => i.session_id == session_id)
      sessionStore().insert({
        session_id,
        meta: {
          ...session?.meta,
          tsd_feedback_ai_summary_status: 'in-progress'
        }
      })

      axios
        .post(
          `${
            import.meta.env.VITE_BACKEND_URL
          }/api/tsd_feedbacks/${tsd_feedback_id}/generate_ai_summary`,
          {
            session_id
          }
        )
        .then(({ data: { data } }: any) => {
          resolve(data)
        })
        .catch(reject)
    })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<TsdFeedback[]>,
    generateAISummary
  }
})
