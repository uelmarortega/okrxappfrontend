import type ActionItemType from "@/enum/modules/macro/ActionItemType"

type ActionItem = {
  action_item_id: number
  actionable_id: number
  actionable_type: string
  converted_actionable_id: number
  converted_actionable_type: string
  assigned_user_id?: string

  title: string
  text: string
  is_checked: boolean
  type: ActionItemType,
  order: number

  created_at: string
  updated_at: string
}

export type { ActionItem }
