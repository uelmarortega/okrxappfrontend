import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { huddleUserStore } from './huddle_user'
import type { Huddle } from '@/types/Huddle/Huddle'
import { videoRoomStore } from '../video_room/video_room'
import { sessionStore } from '../session/session'
import { authStore } from '../auth'
import { scheduleStore } from '../schedule/schedule'
import { departmentStore } from '../department/department'
import { userStore } from '../user'
import type { Ref } from 'vue'
import { wordBarometerStore } from './word_barometer'
import useScheduleCalendarNavigator from '@/composables/utils/Schedule/useScheduleCalendarNavigator'
import axios from 'axios'

// composables
import useKeepNoteWidget from '@/composables/utils/useKeepNoteWidget'

export const huddleStore = defineStore('huddle', () => {
  const crud = useCrud({
    resource: {
      identifier: 'huddle_id',
      path: 'huddles'
    },
    allowComplexProps: ['limited_huddle_users'],
    seedRelatedModels: (huddle: any) => {
      if (huddle.huddle_users) {
        huddleUserStore().merge(huddle.huddle_users)
      }
      if (huddle.current_huddle_user) {
        huddleUserStore().insert(huddle.current_huddle_user)
      }
      if (huddle.auth_huddle_user) {
        huddleUserStore().insert(huddle.auth_huddle_user)
      }
      if (huddle.video_room) {
        videoRoomStore().insert(huddle.video_room)
      }
      if (huddle.todays_session) {
        sessionStore().insert(huddle.todays_session)
      }
      if (huddle.latest_session) {
        sessionStore().insert(huddle.latest_session)
      }
      if (huddle.date_session) {
        sessionStore().insert(huddle.date_session)
      }
      if (huddle.schedule) {
        scheduleStore().insert(huddle.schedule)
      }
      if (huddle.department) {
        departmentStore().insert(huddle.department)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (huddle_id: string) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.huddles.${huddle_id}`

    crud.listen(channel_name).then((channel) => {
      if (!channel.existing) {
        huddleUserStore().listen(channel.private_channel)
        wordBarometerStore().listen(channel.private_channel)
      }
    })
  }

  /**
  * Huddle User Reports
  */
  function fetchHuddleUserReports(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/huddle_users/reports`, { params })
        .then(({ data: { data } }: any) => {
          data.forEach((element: any) => {
            if (element.user) {
              userStore().insert(element.user)
            }
          });
          resolve(data)
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<Huddle[]>,
    listen,
    fetchHuddleUserReports,
    ...useKeepNoteWidget(),
    ...useScheduleCalendarNavigator(),
  }
})
