import type { User } from '../User/User'

type TsdFeedbackFormUser = {
  tsd_feedback_form_user_id: number
  tsd_feedback_form_id: number
  user_id: number

  created_at: string
  updated_at: string

  user?: User
}

export type { TsdFeedbackFormUser }
