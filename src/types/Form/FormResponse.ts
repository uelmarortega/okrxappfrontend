type FormResponse = {
  form_response_id: number,
  form_field_id: number,

  user_id?: number,
  form_responseable_id?: number,
  form_responseable_type?: string,
  value: string,

  created_at: string,
  updated_at: string,
}

export type { FormResponse }
