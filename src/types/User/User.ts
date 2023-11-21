import type { Profile } from '../Profile/Profile'
import type { EmploymentProfile } from '../Employment/EmploymentProfile'


type User = {
  user_id: number
  email: string

  picture_url: string

  profile?: Profile
  employment_profile?: EmploymentProfile
  organizations: Array<any>
  user_personal_goals: Array<any>
}

export type { User }
