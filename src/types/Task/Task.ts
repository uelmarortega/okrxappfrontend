type Task = {
  task_id: number
  organization_id: number
  created_by: number
  assigned_user_id: number

  title: string
  description: string
  status: string
  productivity_level: string
  frequency: string
  start_date: string
  due_date: string
  priority: string
  color: string
  type: string
  order: number

  created_at: string
  updated_at: string
}

export type { Task }
