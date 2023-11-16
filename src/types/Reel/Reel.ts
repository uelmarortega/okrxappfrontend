import type ReelSchedule from "@/enum/modules/Reel/ReelSchedule"
import type ReelStatus from "@/enum/modules/Reel/ReelStatus"
import type { File } from "../File"
import type ReelObjectFit from "@/enum/modules/Reel/ReelObjectFit"

type Reel = {
  reel_id: number
  created_by?: number

  title: number
  caption: string
  status: ReelStatus
  schedule: ReelSchedule
  scheduled_at: string
  published_at: string
  object_fit: ReelObjectFit
  enable_caption: string

  files: File[]

  created_at: string
  updated_at: string
}

export type { Reel }
