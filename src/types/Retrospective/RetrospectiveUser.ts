type RetrospectiveUser = {
  retrospective_user_id: number,
  retrospective_id: number,
  created_by?: number,
  user_id: number,

  role: string,
  is_done: string,
  order: number,

  created_at: string,
  updated_at: string,
}

export type { RetrospectiveUser }
