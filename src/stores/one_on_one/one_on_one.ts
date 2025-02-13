import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { oneOnOneUserStore } from './one_on_one_user'
import { authStore } from '../auth'
import { videoRoomStore } from '../video_room/video_room'
import { sessionStore } from '../session/session'
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import { scheduleStore } from '../schedule/schedule'

// composables
import useDateNavigation from '@/composables/utils/OneOnOne/useDateNavigation'
import useReportingDateNavigator from '@/composables/pinia/Reporting/useReportingDateNavigator'
import useOneOnOneReporting from '@/composables/pinia/Reporting/useOneOnOneReporting'
import useExportPdf from '@/composables/pinia/PDF/useExportPdf'
import { ref } from 'vue'
import { macrosStore } from '../macro/macros'

export const oneOnOneStore = defineStore('one_on_one', () => {
  const crud = useCrud({
    resource: {
      identifier: 'one_on_one_id',
      path: 'one_on_ones'
    },
    allowComplexProps: ['schedule', 'one_on_one_client'],
    seedRelatedModels: (one_on_one) => {
      if (one_on_one.one_on_one_users) {
        oneOnOneUserStore().merge(one_on_one.one_on_one_users)
      }
      if (one_on_one.auth_one_on_one_user) {
        oneOnOneUserStore().insert(one_on_one.auth_one_on_one_user)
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
      if (one_on_one.macros) {
        macrosStore().merge(one_on_one.macros)
      }
    }
  })
  const isAICoachingShown = ref(false)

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
    isAICoachingShown,
    listen,
    ...useDateNavigation(),
    ...useReportingDateNavigator(),
    ...useOneOnOneReporting(),
    ...useExportPdf()
  }
})
