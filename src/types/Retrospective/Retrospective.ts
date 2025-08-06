import type { Session } from '../Session/Session'
import type { VideoRoom } from '../VideoRoom/VideoRoom'

type Retrospective = {
  retrospective_id: number
  parent_id: number
  organization_id: number
  created_by?: number
  question_form_id?: number

  name: string
  description: string
  current_step: string
  allocated_votes_count_per_member: number
  is_entries_hidden: string
  is_anonymous_entries: string
  is_with_random_question: string
  is_using_custom_format: string

  created_at: string
  updated_at: string
  deleted_at: string

  video_room: VideoRoom
  todays_session: Session
  latest_session: Session

  children_count: number
}

export type { Retrospective }
