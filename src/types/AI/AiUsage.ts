type AiUsage = {
  ai_usage_id: number
  organization_id: number
  created_by: number
  ai_usable_id: number
  ai_usable_type: string

  model: string
  prompt_tokens: number
  completion_tokens: number
  duration_in_seconds: number
  total_cost: string

  created_at: string
  updated_at: string
}

export type { AiUsage }