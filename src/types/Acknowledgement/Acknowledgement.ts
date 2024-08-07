import type Model from '@/enum/modules/Model'

type Acknowledgement = {
  acknowledgement_id: number
  acknowledgeable_id: number
  acknowledgeable_type: Model

  user_id: number

  acknowledged: boolean
  acknowledged_at: string


  organization_id: number
  created_at: string
  updated_at: string
}

export type { Acknowledgement }