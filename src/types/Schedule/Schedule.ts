import type Frequency from '@/enum/modules/okrx/Frequency'

interface FrequencyDays {
  alias: String
  name: string
  day_of_week: string
}

type Schedule = {
  schedule_id: number
  organization_id: number
  created_by?: number

  scheduleable_id: number
  scheduleable_type: string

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

  frequency: Frequency
  frequency_days: Array<FrequencyDays>
  frequency_number: number
  timezone: string,

  reminder_minutes: number

  created_at: string
  updated_at: string
}

export type { Schedule }
