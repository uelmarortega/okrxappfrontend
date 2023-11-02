type FormField = {
  form_field_id: number,
  form_id: number,

  type: string,
  label: string,
  description: string,
  meta_data: any,
  placeholder: string,
  is_required: boolean,
  order: number,
}

export type { FormField }
