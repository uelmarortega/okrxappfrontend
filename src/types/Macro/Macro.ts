import MacroName from '@/enum/modules/macro/MacroName'

type Macro = {
  macro_id: number
  organization_id: number
  macroable_id: number
  macroable_type: string
  name: MacroName
  description: string

  meta: any
  enabled_modules: string
  is_enabled: boolean

  created_at: string
  updated_at: string
}

export type { Macro }
