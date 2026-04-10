import { ref } from 'vue'
import { defineStore } from 'pinia'
import useCrud from '@/composables/pinia/useCrud'
import { emojiReactionStore } from './emoji/emoji_reaction'
import { fileStore } from './file/file'
import { userStore } from './user'
import { authStore } from './auth'
import { customEmojiStore } from './emoji/custom_emoji'
import CustomEmoji from '@/enum/modules/emoji/CustomEmoji'

export type FeedbackType = 'bug' | 'feature_request'
export type FeedbackStatus = 'open' | 'in-progress' | 'resolved' | 'closed'
export type FeedbackPriority = 'low' | 'medium' | 'high' | 'critical'
export type FeedbackCategory = 'ui' | 'backend' | 'performance' | 'integration' | 'other'

export interface Feedback {
  feedback_id: number
  type: FeedbackType
  priority?: FeedbackPriority
  category?: FeedbackCategory
  title: string
  description: string
  status: FeedbackStatus
  created_at: string
  created_by?: number
  emoji_reactions_count?: number
  chats_count?: number
  screenshot_file_id?: number
  auth_emoji_reaction?: any
  screenshot_file?: any
  creator?: any
}

export const feedbackStore = defineStore('feedback', () => {
  const crud = useCrud({
    resource: {
      identifier: 'feedback_id',
      path: 'feedbacks'
    },
    allowComplexProps: ['comments'],
    seedRelatedModels: (feedback: any) => {
      if (feedback.auth_emoji_reaction) {
        emojiReactionStore().insert(feedback.auth_emoji_reaction)
      }

      if (feedback.screenshot_file) {
        fileStore().insert(feedback.screenshot_file)
      }

      if (feedback.creator) {
        userStore().insert(feedback.creator)
      }
    }
  })

  const refreshKey = ref(0)

  return {
    ...crud,
    feedbacks: crud.entries,
    refreshKey,
  }
})
