type TsdFeedbackForm = {
  tsd_feedback_form_id: number|string,
  tsd_feedback_id: number,
  form_id: number,

  is_enabled: boolean,
  is_auto_assign_member: boolean,
  is_auto_assign_facilitator: boolean,
  order: number,
}

export type { TsdFeedbackForm }
