type Clientable = {
  clientable_id: number
  organization_id: number
  resource_id: number
  resource_type: string

  client_data_sharing: string
  client?: string
  
  created_at: string
  updated_at: string
}

export type { Clientable }
