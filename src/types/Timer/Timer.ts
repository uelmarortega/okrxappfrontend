import TimerStatus from '../../enum/modules/timer/TimerStatus'
import TimerType from '../../enum/modules/timer/TimerType'
import TimerPurpose from '../../enum/modules/timer/TimerPurpose'

type Timer = {
  timer_id: number
  facilitator_id: number
  timerable_id: number
  timerable_type: string

  type: TimerType
  purpose: TimerPurpose
  status: TimerStatus
  time_run_in_milliseconds: number // milliseconds value
  allocated_time: number // milliseconds value
  start_timestamp: number

  created_at: string
  updated_at: string
}

export type { Timer }
