type AgendaItem = {
  agenda_item_id: number
  created_by?: number
  agenda_itemable_id: number
  agenda_itemable_type: string

  text: string
  is_checked: boolean
  order: number

  created_at: string
  updated_at: string
}

export type { AgendaItem }
