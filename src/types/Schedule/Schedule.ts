import type Model from '@/enum/modules/Model'
import type ScheduleFrequency from '@/enum/modules/schedule/ScheduleFrequency'
import type ScheduleFrequencyOn from '@/enum/modules/schedule/ScheduleFrequencyOn'

type FrequencyDays = {
  alias: String
  name: string
  day_of_week: string
}

type Schedule = {
  schedule_id: number
  organization_id: number
  created_by?: number

  scheduleable_id: number
  scheduleable_type: Model

  title: string
  description: string
  status: string

  start_date: string
  end_date: string
  start_time: string
  end_time: string

  is_recurring: boolean
  is_recurring_until: string
  is_all_day_event: boolean

  frequency: ScheduleFrequency
  frequency_days: FrequencyDays[]
  frequency_number: number
  frequency_on: ScheduleFrequencyOn,
  timezone: string,
  formatted_time: string

  reminder_minutes: number

  created_at: string
  updated_at: string
  next_schedule: string
}

export type { Schedule }
