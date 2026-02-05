export interface DeepWorkZoneParams {
  go_team_id: number | string
  reference: 'current' | 'previous' | 'rolling' | 'custom'
  range: 'day' | 'week' | 'month' | 'year'
  start_date?: string
  end_date?: string
}

export interface DeepWorkZoneLevel {
  title: string
  rank: 'Starter' | 'Master' | 'Distinguished' | 'Proficient'
  stage: number
  min: number
  max: number
  points: number
  progress: number
}

export interface DeepWorkZoneUserStatData {
  multiplai_id: string
  email_address: string
  session_completed: number
  total_session_duration: string
  level: DeepWorkZoneLevel
  ffs_earned: number
}

export interface DeepWorkZoneUserStat {
  status: string
  message: string
  data: DeepWorkZoneUserStatData
}

export interface DeepWorkZoneSessionHistoryData {
  id: number
  date: string
  type: string
  name: string
  duration: string
  ffs: number
  presence: number
  participant_id: number
  time_end: string
  joined_at: string
  presence_data: (number | null)[]
}

export interface DeepWorkZoneSessionHistory {
  status: string
  message: string
  data: DeepWorkZoneSessionHistoryData[]
}

export interface DeepWorkZone {
  user_stat: DeepWorkZoneUserStat
  session_history: DeepWorkZoneSessionHistory
}
