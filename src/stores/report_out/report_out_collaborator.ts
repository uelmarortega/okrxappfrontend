import useCrud from '@/composables/pinia/useCrud'
import type { ReportOutCollaborator } from '@/types/ReportOut/ReportOutCollaborator'
import { defineStore } from 'pinia'
import type { Channel } from 'laravel-echo'

export const reportOutCollaboratorStore = defineStore('report_out_collaborator', () => {
  const crud = useCrud({
    resource: {
      identifier: 'report_out_collaborator_id',
      path: 'report_out_collaborators'
    },
    allowComplexProps: ['author'],
    seedRelatedModels: null
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
      .listen('.reportOutCollaborator.created', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.reportOutCollaborator.updated', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.reportOutCollaborator.deleted', (e: { model: any }) => {
        crud.remove(e.model)
      })
  }

  return {
    ...crud,
    entries: crud.entries.value as ReportOutCollaborator[],
    listen
  }
})
