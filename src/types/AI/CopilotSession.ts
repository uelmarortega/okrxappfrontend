type CopilotSession = {
  copilot_session_id: number
  organization_id: number
  created_by: number

  sessionable_id: number
  sessionable_type: string
  summary: string

  created_at: string
  updated_at: string
}

export type { CopilotSession }