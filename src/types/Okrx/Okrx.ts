import type Frequency from '@/enum/modules/okrx/Frequency'
import type OkrxMeasurementType from '@/enum/modules/okrx/OkrxMeasurementType'
import type OkrxType from '@/enum/modules/okrx/OkrxType'
import type ScoreboardType from '@/enum/modules/okrx/ScoreboardType'
import type Status from '@/enum/modules/okrx/Status'
import type { OkrxWaypoint } from './OkrxWaypoint'
import type { OkrxEntry } from './OkrxEntry'

type Okrx = {
  okrx_id: number
  organization_id: number
  parent_id: number
  okrxable_id: number
  okrxable_type: string

  objective_statement: string
  key_result_statement: string
  xfactor_statement: string
  type: OkrxType
  scoreboard_type: ScoreboardType
  progress_type: 'manual' | 'cumulative'

  measure: string
  measurement_type: OkrxMeasurementType
  operator: string
  action: string
  quality: string
  current_value: number
  start_value: number
  target_value: number
  frequency: Frequency
  frequency_days: Array<object>
  start_date: string
  end_date: string
  retired_at: string
  is_target_value_range: boolean
  is_target_date_range: boolean

  warning_tolerance_from: number
  warning_tolerance_to: number
  enable_lower_upper_limits: boolean
  lower_limit: number
  upper_limit: number

  enable_stretch_target: boolean
  stretch_target_from: number
  stretch_target_to: number

  is_crossed_out: boolean
  sop_link: string | null
  status: Status
  order: number

  // counts
  active_xfactors_count: number
  retired_xfactors_count: number
  xfactors_count: number
  unread_chats_count: number

  recipient_id: number
  recipient_count:number
  
  contributors_count: number

  okrx_waypoints?: OkrxWaypoint[]
  okrx_entries?: OkrxEntry[]
  objective?: Okrx
  xfactors?: Okrx[]
}

export type { Okrx }
