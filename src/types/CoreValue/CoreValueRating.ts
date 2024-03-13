type CoreValueRating = {
  core_value_rating_id: number
  organization_id: number
  core_value_id: number
  core_value_ratingable_id: number
  core_value_ratingable_type: string

  value: string
  rater_id: number
  rater_type: string

  created_at: string
  updated_at: string
}

export type { CoreValueRating }
