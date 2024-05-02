import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { oneOnOneUserStore } from './one_on_one_user'
import { authStore } from '../auth'
import { videoRoomStore } from '../video_room/video_room'
import { sessionStore } from '../session/session'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'

// composables
import useDateNavigation from '@/composables/utils/OneOnOne/useDateNavigation'
<<<<<<< HEAD
import useReportingDateNavigator from '@/composables/pinia/Reporting/useReportingDateNavigator'
import useExportPdf from '@/composables/pinia/PDF/useExportPdf'
=======
import useExportPdf from '@/composables/utils/OneOnOne/useExportPdf'
import useScheduleCalendarNavigator from '@/composables/utils/Schedule/useScheduleCalendarNavigator'
>>>>>>> bedc1c9d8f234cb4c1f1a13c23c3527f5a63dea2
import { scheduleStore } from '../schedule/schedule'
import useOneOnOneReporting from '@/composables/pinia/Reporting/useOneOnOneReporting'

export const oneOnOneStore = defineStore('one_on_one', () => {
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

  return {
    ...crud,
    entries: crud.entries.value as OneOnOne[],
    listen,
    ...useDateNavigation(),
    ...useExportPdf(),
    ...useReportingDateNavigator(),
    ...useScheduleCalendarNavigator(),
    ...useOneOnOneReporting(),
  }
})
