import type FormFieldType from "@/enum/modules/form/FormFieldType"

type FormField = {
  form_field_id: number
  form_id: number
  parent_id: number

  type: FormFieldType
  label: string
  description: string
  meta_data: any
  placeholder: string
  is_required: boolean
  is_hidden: boolean
  order: number
}

export type { FormField }
