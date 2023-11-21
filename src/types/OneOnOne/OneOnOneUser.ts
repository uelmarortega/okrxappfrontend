import type OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'
import type { User } from '../User/User'

type OneOnOneUser = {
  one_on_one_user_id: number
  one_on_one_id: number
  created_by?: number
  user_id: number

  role: OneOnOneUserRole

  created_at: string
  updated_at: string

  user: User
}

export type { OneOnOneUser }
