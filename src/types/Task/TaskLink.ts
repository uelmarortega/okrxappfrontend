type TaskLink = {
  task_link_id: number
  organization_id: number
  user_id: number
  created_by: number
  task_id: number
  linked_task_id: number

  type: string
  date: string
  order: number

  created_at: string
  updated_at: string
}

export type { TaskLink }
