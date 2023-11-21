import useCrud from '@/composables/pinia/useCrud'
import useScheduleCalendarNavigator from '@/composables/utils/Schedule/useScheduleCalendarNavigator'
import type { Schedule } from '@/types/Schedule/Schedule'
import { defineStore } from 'pinia'
import { scheduleUserStore } from './schedule_user'

export const scheduleStore = defineStore('schedule', () => {
  const crud = useCrud({
    resource: {
      identifier: 'schedule_id',
      path: 'schedules'
    },
    allowComplexProps: ['auth_schedule_user', 'frequency_days'],
    seedRelatedModels: (schedule: any) => {
      if (schedule.auth_schedule_user) {
        scheduleUserStore().insert(schedule.auth_schedule_user)
      }
    }
  })

  return {
    ...crud,
    entries: crud.entries.value as Schedule[],
    ...useScheduleCalendarNavigator(),
  }
})
