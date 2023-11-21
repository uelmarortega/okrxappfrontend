import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const missionStatementStore = defineStore('mission_statement', () => {
  const crud = useCrud({
    resource: {
      identifier: 'mission_statement_id',
      path: 'personal_mission_statements'
    },
    allowComplexProps: true,
    seedRelatedModels: () => {}
  })

  return {
    ...crud
  }
})
