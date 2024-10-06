// npm dependencies
import { defineStore } from 'pinia'
import type { Ref } from 'vue'

// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { AiInsight } from '@/types/AI/AiInsight'

export const aiInsightStore = defineStore('ai_insight', () => {
  const crud = useCrud({
    resource: {
      identifier: 'ai_insight_id',
      path: 'ai_insights'
    }
  })

  function generateAiInsights(ai_insightable_id: number, ai_insightable_type: string, queued_generation: boolean = false) {
    return new Promise((resolve, reject) => {
      const form = new Form({
        ai_insightable_id,
        ai_insightable_type,
        queued_generation
      })
      form
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/ai_insights/generate`)
        .then(({ data: { data } }: any) => {
          crud.merge(data)

          resolve(data)
        })
        .catch(reject)
    })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<AiInsight[]>,
    generateAiInsights,
  }
})
