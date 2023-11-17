import useCrud from '@/composables/pinia/useCrud'
import type { Schedule } from '@/types/Schedule/Schedule'
import { defineStore } from 'pinia'

export const scheduleStore = defineStore('schedule', () => {
  const crud = useCrud({
    resource: {
      identifier: 'schedule_id',
      path: 'schedules'
    },
    allowComplexProps: ['auth_schedule_user', 'frequency_days'],
    seedRelatedModels: null
  })

  return {
    ...crud,
    entries: crud.entries.value as Schedule[],
  }
})
