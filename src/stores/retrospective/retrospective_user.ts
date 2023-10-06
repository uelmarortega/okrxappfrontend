import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { userStore } from '../user'

export const retrospectiveUserStore = defineStore('retrospective_user', () => {
  const crud = useCrud({
    resource: {
      identifier: 'retrospective_user_id',
      path: 'retrospective_users'
    },
    allowComplexProps: false,
    seedRelatedModels: null,
  })

  return {
    ...crud
  }
})

