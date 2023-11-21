import type HuddleUserRole from '@/enum/modules/huddle/HuddleUserRole'
import type { User } from '../User/User'

type HuddleUser = {
  huddle_user_id: number
  organization_id: number
  user_id: number
  huddle_id: number
  created_by?: number

  role: HuddleUserRole
  task_priority_format: boolean
  report_minutes: number
  order: number

  is_synched: string
  synched_huddle_ids: boolean

  user: User
}

export type { HuddleUser }
