import type { TsdFeedbackFormUser } from './TsdFeedbackFormUser'
import type { Form } from '../Form/Form'

type TsdFeedbackForm = {
  tsd_feedback_form_id: number
  tsd_feedback_id: number
  form_id: number

  is_enabled: boolean
  is_auto_assign_member: boolean
  is_auto_assign_facilitator: boolean
  is_auto_assign_client: boolean
  order: number

  form?: Form
  tsd_feedback_form_users?: Array<TsdFeedbackFormUser>
}

export type { TsdFeedbackForm }
