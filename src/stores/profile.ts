import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const profileStore = defineStore('profile', () => {
  const crud = useCrud({
    resource: {
      identifier: 'user_id',
      path: 'users'
    },
    allowComplexProps: true,
    seedRelatedModels: (user) => {
    }
  })


  return {
    ...crud
  }
})
