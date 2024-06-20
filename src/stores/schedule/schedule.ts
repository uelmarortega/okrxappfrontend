import type { Ref } from 'vue'
import useCrud from '@/composables/pinia/useCrud'
import useScheduleCalendarNavigator from '@/composables/utils/Schedule/useScheduleCalendarNavigator'
import type { Schedule } from '@/types/Schedule/Schedule'
import { defineStore } from 'pinia'
import { scheduleUserStore } from './schedule_user'
import ScheduleDeleteOption from '@/enum/modules/schedule/ScheduleDeleteOption'
import useRemoveScheduleable from '@/composables/pinia/Schedule/useRemoveScheduleable'
import { huddleStore } from '../huddle/huddle'
import { oneOnOneStore } from '../one_on_one/one_on_one'
import { winWinReportStore } from '../win_win/win_win_report'
import { retrospectiveStore } from '../retrospective/retrospective'
import { reportOutStore } from '../report_out/report_out'
import { authStore } from '../auth'
import { scheduleIntegrationStore } from './schedule_integration'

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

      if (schedule.huddle) {
        huddleStore().insert(schedule.huddle)
      }

      if (schedule.one_on_one) {
        oneOnOneStore().insert(schedule.one_on_one)
      }

      if (schedule.win_win_report) {
        winWinReportStore().insert(schedule.win_win_report)
      }

      if (schedule.retrospective) {
        retrospectiveStore().insert(schedule.retrospective)
      }

      if (schedule.report_out) {
        reportOutStore().insert(schedule.report_out)
      }

      if (schedule.schedule_integrations) {
        scheduleIntegrationStore().merge(schedule.schedule_integrations)
      }

      if (schedule.schedule_users) {
        scheduleUserStore().merge(schedule.schedule_users)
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

  /**
   * Listen to Broadcast Channel
   */
  async function listen() {
    return crud.listen(`organizations.${authStore().currentOrganization?.organization_id}.schedules`)
  }

  return {
    ...crud,
    entries: crud.entries as Ref<Schedule[]>,
    ...useScheduleCalendarNavigator(),
    delete: destroy,
    listen,
  }
})
