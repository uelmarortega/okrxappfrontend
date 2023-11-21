import useCrud from '@/composables/pinia/useCrud'
import type { ScheduleUser } from '@/types/Schedule/ScheduleUser'
import { defineStore } from 'pinia'

export const scheduleUserStore = defineStore('schedule_user', () => {
  const crud = useCrud({
    resource: {
      identifier: 'schedule_user_id',
      path: 'schedule_users'
    },
  })

  return {
    ...crud,
    entries: crud.entries.value as ScheduleUser[],
  }
})
