type WinWinClientPoc = {
  win_win_client_poc_id: number
  uuid: string
  win_win_report_id: number
  tsd_feedback_form_id: number
  user_id?: number

  first_name: string
  last_name: string
  email: string
  role: string
  feedback_reminders_sent_at?: string
  
  created_at: string
  updated_at: string
}

export type { WinWinClientPoc }
