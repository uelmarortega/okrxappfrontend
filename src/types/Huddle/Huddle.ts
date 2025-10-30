import type { Note } from '../Note/Note'
import type { Schedule } from '../Schedule/Schedule'
import type { Session } from '../Session/Session'
import type { VideoRoom } from '../VideoRoom/VideoRoom'
import type { HuddleUser } from './HuddleUser'
import type HuddleScoreboardsDisplay from '@/enum/modules/huddle/HuddleScoreboardsDisplay'

type Huddle = {
  huddle_id: number
  organization_id: number
  created_by?: number
  video_roomable_id: number
  video_roomable_type: string

  name: string
  team_name: boolean
  team_purpose: string
  task_priority_format: string
  task_frequency: string
  check_in_format: string

  rotated_at: string
  rotation_enabled: boolean
  rotation_type: string
  rotation_frequency: string
  default_report_minutes_per_member: number
  is_recording_default_enabled: boolean
  start_automatically: boolean

  sort: number,
  is_in_chart: boolean,
  parent_id: number,

  scoreboards_display: HuddleScoreboardsDisplay[]

  present_attendances_count?: number
  huddle_users_count: number
  absent_attendances_count?: number
  vacation_leave_attendances_count?: number
  sick_leave_attendances_count?: number
  unread_chats_count?: number

  limited_huddle_users?: HuddleUser[]
  huddle_users: HuddleUser[]
  video_room: VideoRoom
  todays_session: Session
  latest_session: Session
  schedule?: Schedule

  child_teams: Huddle[]
  hide: boolean
  expand: boolean

  isKeepNoteWidgetExpanded: boolean,
  isKeepNoteArchiveExpanded: boolean,
  noteActiveSelection: Note,
  noteLoadSelection: Note,
}

export type { Huddle }
