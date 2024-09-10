import type { DailyTarget } from "./DailyTarget"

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
}

type OkrxTrend = {
  okrx_id: number
  trends: Trend[]
}

export type { OkrxTrend, Trend }
