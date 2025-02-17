type ScheduleIntegration = {
  schedule_integration_id: number,
  organization_id: number
  created_by: number
  schedule_id: number

  provider: string
  schedule_provider_id: number
}

export type { ScheduleIntegration }