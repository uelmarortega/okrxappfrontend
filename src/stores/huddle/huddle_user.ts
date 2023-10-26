import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { userStore } from '../user'
import { ref } from 'vue'
import type { Channel } from 'laravel-echo'
import type { HuddleUser } from '@/types/Huddle/HuddleUser'

export const huddleUserStore = defineStore('huddle_user', () => {
  // state
  const current_user_id: any = ref(null)

  const crud = useCrud({
    resource: {
      identifier: 'huddle_user_id',
      path: 'huddle_users'
    },
    seedRelatedModels: (huddle_user) => {
      if (huddle_user.user) {
        userStore().insert(huddle_user.user)
      }
    }
  })

  const setCurrentUser = (user_id:any) => {
    current_user_id.value = user_id
  }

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
    listen,

    // state
    current_user_id,

    // actions
    setCurrentUser,
  }
})
