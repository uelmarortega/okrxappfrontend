import type { User } from './User'

type UserLeave = {
  user_leave_id: number
  user_id: number
  created_by: number
  type: 'sick' | 'vacation'
  reason: string

  start_date: string
  end_date: string

  user?: User
  creator?: User
}

export type { UserLeave }
