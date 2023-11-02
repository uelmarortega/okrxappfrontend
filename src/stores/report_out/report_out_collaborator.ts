import useCrud from '@/composables/pinia/useCrud'
import type { ReportOutCollaborator } from '@/types/ReportOut/ReportOutCollaborator'
import type { ReportOutReporter } from '@/types/ReportOut/ReportOutReporter'
import { defineStore } from 'pinia'

export const reportOutCollaboratorStore = defineStore('report_out_collaborator', () => {
  const crud = useCrud({
    resource: {
      identifier: 'report_out_collaborator_id',
      path: 'report_out_collaborators'
    },
    allowComplexProps: ['author'],
    seedRelatedModels: null
  })

  return {
    ...crud,
    entries: crud.entries.value as ReportOutCollaborator[],
  }
})

