type TaskPriority = {
  task_priority_id: number
  created_by: number
  huddle_id: number
  task_id: number
  user_id: number

  status: string
  priority: string
  is_catch_up: boolean
  has_catch_up: boolean
  is_missed: boolean
  priority_date: string
  due_date: string
  order: number

  start_time: string
  end_time: string

  created_at: string
  updated_at: string
}

export type { TaskPriority }
