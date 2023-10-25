type RetrospectiveEntry = {
  retrospective_entry_id: number,
  retrospective_tab_id: number,
  user_id: number,

  title: string,
  order: number,

  created_at: string,
  updated_at: string,
}

export type { RetrospectiveEntry }
