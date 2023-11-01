import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { retrospectiveUserStore } from './retrospective_user'
import { videoRoomStore } from '../video_room/video_room'
import { sessionStore } from '../session/session'
import type { Retrospective } from '@/types/Retrospective/Retrospective'
import { authStore } from '../auth'
import { timerStore } from '../timer'

export const retrospectiveStore = defineStore('retrospective', () => {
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
      if (retrospective.countdown_timer) {
        timerStore().insert(retrospective.countdown_timer)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (one_on_one_id: string) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.retrospectives.${one_on_one_id}`

    crud.listen(channel_name).then((channel) => {
      if (!channel.existing) {
        retrospectiveUserStore().listen(channel.private_channel)
      }
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as Retrospective[],
    listen
  }
})
