import type { Huddle } from '@/types/Huddle/Huddle'

type Department = {
  department_id: number,
  organization_id: number,

  name: string,
  description: string,
  color_code: string,

  created_at: string,
  updated_at: string,

  huddles?: Huddle[]
}

export type { Department }
