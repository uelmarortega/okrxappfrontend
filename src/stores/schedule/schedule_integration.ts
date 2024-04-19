import useCrud from '@/composables/pinia/useCrud'
import type { ScheduleIntegration } from '@/types/Schedule/ScheduleIntegration'
import { defineStore } from 'pinia'
import type { Ref } from 'vue'

export const scheduleIntegrationStore = defineStore('schedule_integration', () => {
  const crud = useCrud({
    resource: {
      identifier: 'schedule_integration_id',
      path: 'schedule_integrations'
    }
  })

  return {
    ...crud,
    entries: crud.entries as Ref<ScheduleIntegration[]>
  }
})
