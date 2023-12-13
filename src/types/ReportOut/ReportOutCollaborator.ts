import type { User } from "../User/User"

type ReportOutCollaborator = {
  report_out_collaborator_id: number
  report_out_id: number
  user_id: number

  role: string
  permission: string

  created_at: string
  updated_at: string

  user: User
}

export type { ReportOutCollaborator }
