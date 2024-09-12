import type { DailyTarget } from "./DailyTarget"
import type { OkrxEntry } from "./OkrxEntry"

type Trend = {
  okrx_waypoint_id: number
  name: string
  value: number
  stretch_target: number
  daily_targets?: Array<DailyTarget>
  date: string
  date_to: string
  progress: number
  tolerance: number
  current_target_value: number
  current_stretch_target_value: number,

  okrx_entries: Array<OkrxEntry>
}

type OkrxTrend = {
  okrx_id: number
  trends: Trend[]
}

export type { OkrxTrend, Trend }
