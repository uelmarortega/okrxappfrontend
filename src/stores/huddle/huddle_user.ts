import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { userStore } from '../user'
import { ref } from 'vue'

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

  return {
    ...crud,

    // state
    current_user_id,

    // actions
    setCurrentUser,
  }
})
