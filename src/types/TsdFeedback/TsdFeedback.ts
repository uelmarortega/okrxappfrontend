import type TsdFeedbackStatus from "@/enum/modules/tsd_feedback/TsdFeedbackStatus"

type TsdFeedback = {
  tsd_feedback_id: number,
  organization_id: number,
  created_by?: number,
  origin_id?: number,

  name: string,
  description: string,
  status: TsdFeedbackStatus,
  is_template: boolean,
}

export type { TsdFeedback }
