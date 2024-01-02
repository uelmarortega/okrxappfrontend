import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { userStore } from '../user'
import type { Channel } from 'laravel-echo'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'
import type { Ref } from 'vue'

export const oneOnOneUserStore = defineStore('one_on_one_user', () => {
  const crud = useCrud({
    resource: {
      identifier: 'one_on_one_user_id',
      path: 'one_on_one_users'
    },
    allowComplexProps: false,
    seedRelatedModels: (one_on_one_user) => {
      if (one_on_one_user.user) {
        userStore().insert(one_on_one_user.user)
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
    entries: crud.entries as Ref<OneOnOneUser[]>,
    listen
  }
})
