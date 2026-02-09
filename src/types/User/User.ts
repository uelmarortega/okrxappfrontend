import type { Profile } from '../Profile/Profile'
import type { EmploymentProfile } from '../Employment/EmploymentProfile'
import type { MissionStatement } from '../Profile/MissionStatement'
import type { OAuthProvider } from '../OAuthProvider/OAuthProvider'
import type { UserLeave } from './UserLeave'
import type { LoveLanguage } from '../Profile/LoveLanguage'
import type { BirdProfile } from '../Profile/BirdProfile'

type User = {
  user_id: number
  go_team_id?: number
  email: string
  is_dummy: boolean

  picture_url: string

  profile?: Profile
  love_language?: LoveLanguage
  bird_profile?: BirdProfile
  employment_profile?: EmploymentProfile
  organizations: Array<any>
  personal_mission_statement: MissionStatement
  user_personal_goals: Array<any>
  oauth_providers: Array<OAuthProvider>
  user_leaves?: UserLeave[]
  latest_user_leave?: UserLeave
  huddle_reports?: number
}

export type { User }
