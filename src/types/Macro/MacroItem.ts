import MacroName from '@/enum/modules/macro/MacroName'
import TimerPurpose from '@/enum/modules/timer/TimerPurpose'

type MacroItem = {
  macro: MacroName
  macro_name: string
  completed: boolean
  default_timer_in_milliseconds: number
  is_running: boolean
  elapsed_time_run_in_milliseconds: number
  timer_purpose: TimerPurpose | null
}

export type { MacroItem }