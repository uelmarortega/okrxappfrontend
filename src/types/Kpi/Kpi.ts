type Kpi = {
  kpi_id: number
  organization_id: number
  kpiable_type: string
  kpiable_id: number
  user_id: number

  name: string
  current_value: string
  value_type: string
  current_view: string
  show_total: boolean
  sort: number

  start_date: string
  end_date: string
  created_at: string
  updated_at: string
}

export type { Kpi }
