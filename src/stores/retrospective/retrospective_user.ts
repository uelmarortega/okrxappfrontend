import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { userStore } from '../user'
import type { RetrospectiveUser } from '@/types/Retrospective/RetrospectiveUser'
import type { Channel } from 'laravel-echo'
import type { Ref } from 'vue'

export const retrospectiveUserStore = defineStore('retrospective_user', () => {
  const crud = useCrud({
    resource: {
      identifier: 'retrospective_user_id',
      path: 'retrospective_users'
    },
    allowComplexProps: false,
    seedRelatedModels: (retrospective_user) => {
      if (retrospective_user.user) {
        userStore().insert(retrospective_user.user)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
      .listen('.retrospectiveUser.created', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.retrospectiveUser.updated', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.retrospectiveUser.deleted', (e: { model: any }) => {
        crud.remove(e.model)
      })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<RetrospectiveUser[]>,
    listen
  }
})
