import type { Ref } from 'vue'
import useCrud from '@/composables/pinia/useCrud'
import useScheduleCalendarNavigator from '@/composables/utils/Schedule/useScheduleCalendarNavigator'
import type { Schedule } from '@/types/Schedule/Schedule'
import { defineStore } from 'pinia'
import { scheduleUserStore } from './schedule_user'
import ScheduleDeleteOption from '@/enum/modules/schedule/ScheduleDeleteOption'
import useRemoveScheduleable from '@/composables/pinia/Schedule/useRemoveScheduleable'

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

  /**
   * Override delete function
   */
  function destroy(
    id: number,
    params?: any,
    abort_controller: AbortController | null = null,
    immediate: boolean = false
  ) {
    if (params.delete_option === ScheduleDeleteOption.ScheduleableAlso) {
      useRemoveScheduleable(crud).removeScheduleable(id)
    }
    return crud.delete(id, params, abort_controller, immediate)
  }

  return {
    ...crud,
    entries: crud.entries as Ref<Schedule[]>,
    ...useScheduleCalendarNavigator(),
    delete: destroy,
  }
})
