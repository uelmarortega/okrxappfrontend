import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

// types
import type { TsdFeedbackFormUser } from '@/types/TsdFeedback/TsdFeedbackFormUser'

// stores
import { userStore } from '../user'
import type { Ref } from 'vue'

export const tsdFeedbackFormUserStore = defineStore('tsd_feedback_form_user', () => {
  const crud = useCrud({
    resource: {
      identifier: 'tsd_feedback_form_user_id',
      path: 'tsd_feedback_form_users'
    },
    seedRelatedModels: (tsd_feedback_form_user) => {
      if (tsd_feedback_form_user.user) {
        userStore().insert(tsd_feedback_form_user.user)
      }
    }
  })

  return {
    ...crud,
    entries: crud.entries as Ref<TsdFeedbackFormUser[]>
  }
})
