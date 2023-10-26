type RetrospectiveFormat = {
  retrospective_format_id: number,
  organization_id: number,
  retrospective_id?: number,
  created_by?: number,

  name: string,
  img: string,
  description: string,
  is_template: string,

  created_at: string,
  updated_at: string,
}

export type { RetrospectiveFormat }
