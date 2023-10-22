import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from "pinia";

export const scheduleStore = defineStore('schedule', () => {
  const crud = useCrud({
    resource: {
      identifier: 'scheduleable_id',
      path: 'schedules'
    },
    allowComplexProps: ['auth_schedule_user', 'frequency_days'],
    seedRelatedModels: null
  })

  return {
    ...crud
  }
})
