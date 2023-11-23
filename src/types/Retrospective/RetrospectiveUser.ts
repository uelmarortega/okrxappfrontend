import type { User } from '../User/User'

type RetrospectiveUser = {
  retrospective_user_id: number
  retrospective_id: number
  created_by?: number
  user_id: number

  role: string
  is_done_on_activity: string
  order: number

  created_at: string
  updated_at: string

  user: User
}

export type { RetrospectiveUser }
