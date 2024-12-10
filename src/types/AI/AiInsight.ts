type AiInsight = {
  ai_insight_id: number
  organization_id: number

  ai_insightable_id: number
  ai_insightable_type: string
  type: string
  content: string
  prompt: string

  created_at: string
  updated_at: string
}

export type { AiInsight }