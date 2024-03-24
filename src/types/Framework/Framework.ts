import type { File } from "../File"
import type { OneOnOne } from "../OneOnOne/OneOnOne"

type Framework = {
  framework_id: number
  organization_id: number
  created_by?: number
  one_on_one_id?: number
  file_id?: number

  title: string
  description: string
  url: string
  type: string
  visibility: string
  is_embedded: string

  files: File[]
  one_on_ones: OneOnOne[]

  created_at: string
  updated_at: string
}

export type { Framework }
