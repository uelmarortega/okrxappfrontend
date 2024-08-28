import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { userStore } from '../user'
import type { Channel } from 'laravel-echo'
import type { HuddleUser } from '@/types/Huddle/HuddleUser'

export const huddleUserStore = defineStore('huddle_user', () => {
  const crud = useCrud({
    resource: {
      identifier: 'huddle_user_id',
      path: 'huddle_users'
    },
    allowComplexProps: ['synched_huddle_ids'],
    seedRelatedModels: (huddle_user) => {
      if (huddle_user.user) {
        userStore().insert(huddle_user.user)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
      .listen('.huddleUser.created', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.huddleUser.updated', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.huddleUser.deleted', (e: { model: any }) => {
        crud.remove(e.model)
      })
  }

  return {
    ...crud,
    entries: crud.entries.value as HuddleUser[],
    listen
  }
})
