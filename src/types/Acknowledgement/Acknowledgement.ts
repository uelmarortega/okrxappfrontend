import type Model from '@/enum/modules/Model'

type Acknowledgement = {
  acknowledgement_id: number
  acknowledgeable_id: number
  acknowledgeable_type: Model

  leader_id: number
  member_id: number

  leader_acknowledged: boolean
  member_acknowledged: boolean

  leader_acknowledged_at: string
  member_acknowledged_at: string

  organization_id: number
  created_at: string
  updated_at: string
}

export type { Acknowledgement }