// npm dependencies
import { defineStore } from 'pinia'
import type { Ref } from 'vue'

// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { AiInsight } from '@/types/AI/AiInsight'
import { authStore } from '../auth'
import { sessionStore } from '../session/session'
import type AiInsightType from '@/enum/modules/ai/AiInsightType'

export const aiInsightStore = defineStore('ai_insight', () => {
  const crud = useCrud({
    resource: {
      identifier: 'ai_insight_id',
      path: 'ai_insights'
    },
    allowComplexProps: true
  })

  function generateAiInsights(
    ai_insightable_id: number,
    ai_insightable_type: string,
    queued_generation: boolean = false,
    force: boolean = false
  ) {
    return new Promise((resolve, reject) => {
      const form = new Form({
        ai_insightable_id,
        ai_insightable_type,
        queued_generation,
        force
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

  function generateAiInsight(
    ai_insightable_id: number,
    ai_insightable_type: string,
    type: AiInsightType
  ) {
    return new Promise((resolve, reject) => {
      const form = new Form({
        ai_insightable_id,
        ai_insightable_type,
        type
      })
      form
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/ai_insights/generate_insight`)
        .then(({ data: { data } }: any) => {
          crud.insert(data)

          resolve(data)
        })
        .catch(reject)
    })
  }

  function regenerateFocusAreaAiInsights(ai_insight_id: number) {
    return new Promise((resolve, reject) => {
      const form = new Form({})
      form
        .patch(
          `${
            import.meta.env.VITE_BACKEND_URL
          }/api/ai_insights/${ai_insight_id}/regenerate_focus_area`
        )
        .then(({ data: { data } }: any) => {
          crud.insert(data)

          resolve(data)
        })
        .catch(reject)
    })
  }

  function generatePostMeetingInsightUsingUrgentTemplate(session_id: number) {
    return new Promise<void>((resolve, reject) => {
      const form = new Form({
        session_id
      })

      form.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/ai_insights/generate_post_meeting_using_urgent_report_template`
      )
      .then(({ data: { data } }: any) => {
        sessionStore().insert(data)
        resolve(data)
      })
      .catch(reject)
    })
  }

  /**
   * Listen to Broadcast Channel
   */
  const listen = async (ai_insightable_id: number, ai_insightable_type: string) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.ai_insights.${ai_insightable_id}.${ai_insightable_type}`

    await crud.listen(channel_name).then((channel) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.aiInsight.created', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.aiInsight.updated', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.aiInsight.deleted', (e: { model: any }) => {
            crud.remove(e.model)
          })
      }
    })
  }

  function generatePromptResultPreview(ai_insight_id: number, prompt: string) {
    return new Promise<void>((resolve, reject) => {
      const form = new Form({
        prompt
      })

      form.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/ai_insights/${ai_insight_id}/generate_prompt_result_preview`
      )
      .then(({ data }: any) => {
        resolve(data)
      })
      .catch(reject)
    })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<AiInsight[]>,
    generateAiInsights,
    generateAiInsight,
    regenerateFocusAreaAiInsights,
    generatePostMeetingInsightUsingUrgentTemplate,
    listen,
    generatePromptResultPreview,
  }
})
