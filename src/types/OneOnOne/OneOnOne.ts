import type { Session } from '../Session/Session'
import type { VideoRoom } from '../VideoRoom/VideoRoom'
import type { Schedule } from '../Schedule/Schedule'
import type { OneOnOneUser } from './OneOnOneUser'
import type { Macro } from '../Macro/Macro'

type OneOnOne = {
  one_on_one_id: number
  organization_id: number
  created_by?: number

  name: string

  created_at: string
  updated_at: string
  deleted_at: string

  one_on_one_users: OneOnOneUser[]
  video_room: VideoRoom
  schedule?: Schedule
  todays_session: Session
  latest_session: Session
  macros: Macro
}

export type { OneOnOne }
