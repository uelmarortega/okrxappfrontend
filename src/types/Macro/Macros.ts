type Macros = {
  macro_id: number
  organization_id: number
  macroable_id: number
  macroable_type: string
  name: string
  description: string

  meta: string
  enabled_modules: string
  is_enabled: boolean

  created_at: string
  updated_at: string
}

export type { Macros }
