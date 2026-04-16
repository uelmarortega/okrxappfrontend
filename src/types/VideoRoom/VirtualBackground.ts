type VirtualBackground = {
  id: number
  virtual_backgroundable_id: number
  virtual_backgroundable_type: 'user' | 'organization'
  file_id: number
  label: string
  is_default: boolean

  created_at: string
  updated_at: string

  file: {
    file_id: number
    route: string
    name: string
    mime: string
    size: number
  } | null
}

export type { VirtualBackground }
