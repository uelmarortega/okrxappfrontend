import type { Profile } from '../Profile/Profile'
import type { EmploymentProfile } from '../Employment/EmploymentProfile'
import type { MissionStatement } from '../Profile/MissionStatement'

type User = {
  user_id: number
  email: string

  picture_url: string

  profile?: Profile
  employment_profile?: EmploymentProfile
  organizations: Array<any>
  personal_mission_statement: MissionStatement
}

export type { User }
