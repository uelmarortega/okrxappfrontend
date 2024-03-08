import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { oneOnOneUserStore } from './one_on_one_user'
import { authStore } from '../auth'
import { videoRoomStore } from '../video_room/video_room'
import { sessionStore } from '../session/session'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import { ref } from 'vue'
import axios from 'axios'

// composables
import useDateNavigation from '@/composables/utils/OneOnOne/useDateNavigation'
import useScheduleCalendarNavigator from '@/composables/utils/Schedule/useScheduleCalendarNavigator'
import { scheduleStore } from '../schedule/schedule'

export const oneOnOneStore = defineStore('one_on_one', () => {
  const statisticNumbers = ref(null)
  const statisticCharts = ref(null)
  const previousStatisticNumbers = ref(null)
  const filterView = ref('all-time')
  const filterPriority = ref('parent')
  const crud = useCrud({
    resource: {
      identifier: 'one_on_one_id',
      path: 'one_on_ones'
    },
    allowComplexProps: ['schedule', 'one_on_one_client'],
    seedRelatedModels: (one_on_one) => {
      if (one_on_one.one_on_one_users) {
        one_on_one.one_on_one_users.forEach((oneOnOneUsers: any) => {
          oneOnOneUserStore().insert(oneOnOneUsers)
        })
      }
      if (one_on_one.video_room) {
        videoRoomStore().insert(one_on_one.video_room)
      }
      if (one_on_one.todays_session) {
        sessionStore().insert(one_on_one.todays_session)
      }
      if (one_on_one.latest_session) {
        sessionStore().insert(one_on_one.latest_session)
      }
      if (one_on_one.date_session) {
        sessionStore().insert(one_on_one.date_session)
      }
      if (one_on_one.schedule) {
        scheduleStore().insert(one_on_one.schedule)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (one_on_one_id: string) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.one_on_ones.${one_on_one_id}`

    crud.listen(channel_name).then((channel) => {
      if (!channel.existing) {
        oneOnOneUserStore().listen(channel.private_channel)
      }
    })
  }

  /**
  * 1:1 Statistic Numbers
  */
  function fetchOneOnOneStatisticNumbers(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/one_on_ones/statistics/numbers`, { params })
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
  * Previous 1:1 Statistic Numbers
  */
  function fetchPreviousOneOnOneStatisticNumbers(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/one_on_ones/statistics/numbers`, { params })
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
  * 1:1 Statistic Charts
  */
  function fetchOneOnOneStatisticCharts(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/one_on_ones/statistics/chart`, { params })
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
    entries: crud.entries.value as OneOnOne[],
    listen,
    ...useDateNavigation(),
    ...useScheduleCalendarNavigator(),
    statisticNumbers,
    statisticCharts,
    previousStatisticNumbers,
    filterView,
    filterPriority,
    fetchOneOnOneStatisticNumbers,
    fetchPreviousOneOnOneStatisticNumbers,
    fetchOneOnOneStatisticCharts,
  }
})
