type ReportOutReporter = {
  report_out_reporter_id: number,
  report_out_id: number,
  reference_report_out_id?: number,
  parent_id?: number,
  reporter_id?: number,
  reporter_type?: string,

  name: string,
  is_expanded: boolean,
  is_selected: boolean,
  is_referencing_previous_report_out_wins: boolean,
  is_referencing_previous_scoreboards: boolean,
  order: number,

  created_at: string,
  updated_at: string,
}

export type { ReportOutReporter }
