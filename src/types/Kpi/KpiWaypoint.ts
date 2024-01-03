type KpiWaypoint = {
  kpi_waypoint_id: number
  organization_id: number
  kpi_id: number

  value: string
  target_value: string
  sort: string

  target_date: string
  created_at: string
  updated_at: string
}

export type { KpiWaypoint }
