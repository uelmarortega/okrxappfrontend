export interface DeepWorkZoneUserStatParams {
  go_team_id: number | string
  reference?: 'current' | 'previous' | 'rolling' | 'custom'
  range?: 'day' | 'week' | 'month' | 'year'
  start_date?: string
  end_date?: string
}

export interface DeepWorkZoneSessionHistoryParams {
  go_team_id: number | string
  keyword?: string
  type?: string
  date_start?: string
  date_end?: string
  page?: number
}

export interface DeepWorkZone {
  user_stat: DeepWorkZoneUserStat
  session_history: DeepWorkZoneSessionHistory
}

// User Stat
export interface DeepWorkZoneUserStat {
  points: number
  status: string
  message: string
  data: DeepWorkZoneUserStatData
}
interface DeepWorkZoneUserStatData {
  multiplai_id: string
  email_address: string
  session_completed: number
  total_session_duration: string
  level: DeepWorkZoneLevel
}

interface DeepWorkZoneLevel {
  title: string
  rank: 'Starter' | 'Beginner' | 'Distinguished' | 'Proficient' | 'Master'
  stage: number
  min: number
  max: number
  points: number
  progress: number
}

// Session History
export interface DeepWorkZoneSessionHistory {
  status: string
  message: string
  data: DeepWorkZoneSessionHistoryData[]
  meta: DeepWorkZoneSessionHistoryMeta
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

export interface DeepWorkZoneSessionHistoryMeta {
  pagination: {
    current_page: number
    per_page: number
    total: number
    last_page: number
  }
}
