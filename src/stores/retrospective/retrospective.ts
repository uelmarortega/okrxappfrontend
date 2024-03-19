import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { retrospectiveUserStore } from './retrospective_user'
import { videoRoomStore } from '../video_room/video_room'
import { sessionStore } from '../session/session'
import type { Retrospective } from '@/types/Retrospective/Retrospective'
import { timerStore } from '../timer'
import axios from 'axios'
import { formStore } from '../form/form'
import { retrospectiveEntryStore } from './retrospective_entry'
import { retrospectiveActionItemStore } from './retrospective_action_item'
import { retrospectiveFormatStore } from './retrospective_format'
import useEmojiReactionListener from '@/composables/utils/Emoji/useEmojiReactionListener'
import type { Ref } from 'vue'
import { ref } from 'vue'
import { scheduleStore } from '../schedule/schedule'
import { retrospectiveTabStore } from './retrospective_tab'

// composables
import useDateNavigation from '@/composables/utils/OneOnOne/useDateNavigation'
import useScheduleCalendarNavigator from '@/composables/utils/Schedule/useScheduleCalendarNavigator'

export const retrospectiveStore = defineStore('retrospective', () => {
  const statisticNumbers = ref(null)
  const statisticCharts = ref(null)
  const previousStatisticNumbers = ref(null)
  const filterView = ref('all-time')
  const crud = useCrud({
    resource: {
      identifier: 'retrospective_id',
      path: 'retrospectives'
    },
    allowComplexProps: false,
    seedRelatedModels: (retrospective) => {
      if (retrospective.retrospective_facilitators) {
        retrospectiveUserStore().merge(retrospective.retrospective_facilitators)
      }
      if (retrospective.retrospective_users) {
        retrospectiveUserStore().merge(retrospective.retrospective_users)
      }
      if (retrospective.video_room) {
        videoRoomStore().insert(retrospective.video_room)
      }
      if (retrospective.todays_session) {
        sessionStore().insert(retrospective.todays_session)
      }
      if (retrospective.latest_session) {
        sessionStore().insert(retrospective.latest_session)
      }
      if (retrospective.date_session) {
        sessionStore().insert(retrospective.date_session)
      }
      if (retrospective.countdown_timer) {
        timerStore().insert(retrospective.countdown_timer)
      }
      if (retrospective.question_form) {
        formStore().insert(retrospective.question_form)
      }
      if (retrospective.retrospective_format) {
        retrospectiveFormatStore().insert(retrospective.retrospective_format)
      }
      if (retrospective.retrospective_action_items) {
        retrospectiveActionItemStore().merge(retrospective.retrospective_action_items)
      }
      if (retrospective.schedule) {
        scheduleStore().insert(retrospective.schedule)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (retrospective_id: number) => {
    crud.listen(retrospective_id).then((channel) => {
      if (!channel.existing) {
        retrospectiveUserStore().listen(channel.private_channel)
        retrospectiveTabStore().listen(channel.private_channel)
        retrospectiveEntryStore().listen(channel.private_channel)
        retrospectiveActionItemStore().listen(channel.private_channel)
        useEmojiReactionListener().listen(channel.private_channel)
      }
    })
  }

  function generateQuestionForm(retrospective_id: number) {
    return new Promise((resolve: any) => {
      axios
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/retrospectives/${retrospective_id}/generate_question_form`)
        .then(({ data: { data } }) => {
          crud.insert(data)
          resolve()
        })
    })
  }


  /**
    * Retrospective Statistic Numbers
    */
  function fetchRetroStatisticNumbers(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/retrospectives/statistics/numbers`, { params })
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
  * Previous Retrospective Statistic Numbers
  */
  function fetchPreviousRetroStatisticNumbers(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/retrospectives/statistics/numbers`, { params })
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
  * Retrospective Statistic Charts
  */
  function fetchRetroStatisticCharts(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/retrospectives/statistics/chart`, { params })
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
    entries: crud.entries as Ref<Retrospective[]>,
    listen,
    generateQuestionForm,
    ...useDateNavigation(),
    ...useScheduleCalendarNavigator(),
    statisticNumbers,
    statisticCharts,
    previousStatisticNumbers,
    filterView,
    fetchRetroStatisticNumbers,
    fetchPreviousRetroStatisticNumbers,
    fetchRetroStatisticCharts,
  }
})
