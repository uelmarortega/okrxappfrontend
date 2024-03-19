import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { userStore } from '../user'
import { authStore } from '../auth'
import { sessionStore } from '../session/session'
import { videoRoomStore } from '../video_room/video_room'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import { tsdFeedbackStore } from '../tsd_feedback/tsd_feedback'
import { scheduleStore } from '../schedule/schedule'
import { ref } from 'vue'
import axios from 'axios'
import { coreValueRatingStore } from '../core_value/core_value_rating'

// composables
import useDateNavigation from '@/composables/utils/OneOnOne/useDateNavigation'
import useScheduleCalendarNavigator from '@/composables/utils/Schedule/useScheduleCalendarNavigator'

export const winWinReportStore = defineStore('win_win_report', () => {
  const statisticNumbers = ref(null)
  const statisticCharts = ref(null)
  const previousStatisticNumbers = ref(null)
  const filterView = ref('all-time')
  const crud = useCrud({
    resource: {
      identifier: 'win_win_report_id',
      path: 'win_win_reports'
    },
    allowComplexProps: ['schedule', 'facilitator', 'huddle_setting', 'scoreboard_setting', 'win_win_report_client'],
    seedRelatedModels: (win_win_report) => {
      if (win_win_report.user) {
        userStore().insert(win_win_report.user)
      }
      if (win_win_report.facilitator) {
        userStore().insert(win_win_report.facilitator)
      }
      if (win_win_report.todays_session) {
        sessionStore().insert(win_win_report.todays_session)
      }
      if (win_win_report.latest_session) {
        sessionStore().insert(win_win_report.latest_session)
      }
      if (win_win_report.date_session) {
        sessionStore().insert(win_win_report.date_session)
      }
      if (win_win_report.video_room) {
        videoRoomStore().insert(win_win_report.video_room)
      }
      if (win_win_report.tsd_feedback) {
        tsdFeedbackStore().insert(win_win_report.tsd_feedback)
      }
      if (win_win_report.schedule) {
        scheduleStore().insert(win_win_report.schedule)
      }
      if (win_win_report.core_value_ratings) {
        coreValueRatingStore().merge(win_win_report.core_value_ratings)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (win_win_report_id: string) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.win_win_reports.${win_win_report_id}`

    return crud.listen(channel_name)
  }


  /**
  * WIN:WIN Statistic Numbers
  */
  function fetchWinWinStatisticNumbers(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/win_win_reports/statistics/numbers`, { params })
        .then((data: any) => {

          //assign numbers
          statisticNumbers.value = data.data

          //set chart data from stat data if set to all-time
          if (filterView.value === 'all-time') {
            // @ts-ignore
            statisticCharts.value = [{
              completed: data.data?.conducted_sessions_count,
              in_progress: data.data?.in_progress_sessions_count,
              missed: data.data?.missed_sessions_count,
              on_schedule: data.data?.on_schedule_sessions_count,
              session_date: "All Time",
            }];
          }

          resolve(data.data)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  /**
  * Previous WIN:WIN Statistic Numbers
  */
  function fetchPreviousWinWinStatisticNumbers(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/win_win_reports/statistics/numbers`, { params })
        .then((data: any) => {

          //assign numbers
          previousStatisticNumbers.value = data.data
          resolve(data.data)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  /**
  * WIN:WIN Statistic Charts
  */
  function fetchWinWinStatisticCharts(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/win_win_reports/statistics/chart`, { params })
        .then((data: any) => {

          //assign chart numbers for all-time
          statisticCharts.value = data.data
          resolve(data.data)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }


  return {
    ...crud,
    entries: crud.entries.value as WinWinReport[],
    listen,
    ...useDateNavigation(),
    ...useScheduleCalendarNavigator(),
    statisticNumbers,
    statisticCharts,
    previousStatisticNumbers,
    filterView,
    fetchWinWinStatisticNumbers,
    fetchPreviousWinWinStatisticNumbers,
    fetchWinWinStatisticCharts,
  }
})
