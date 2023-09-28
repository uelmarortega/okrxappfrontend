import type { DailyTarget } from './DailyTarget'

type OkrxWaypoint = {
  okrx_waypoint_id?: number,
  organization_id?: number,
  okrx_id?: number,

  name: string,
  value: number,
  stretch_target: number,
  daily_targets?: Array<DailyTarget>,
  date: string,
  date_to?: string,
}

export type { OkrxWaypoint }
