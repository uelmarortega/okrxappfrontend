type RetrospectiveActionItem = {
  retrospective_action_item_id: number
  retrospective_id: number
  retrospective_entry_id?: number
  created_by?: number
  user_id?: number
  action_itemable_id?: number
  action_itemable_type?: string

  title: string
  order: number

  created_at: string
  updated_at: string
}

export type { RetrospectiveActionItem }
