import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { userStore } from '../user'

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

  return {
    ...crud
  }
})

