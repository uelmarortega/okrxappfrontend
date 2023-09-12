import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const oneOnOneUserStore = defineStore('one_on_one_user', () => {
  const crud = useCrud({
    resource: {
      identifier: 'one_on_one_user_id',
      path: 'one_on_one_users'
    },
    allowComplexProps: true,
    seedRelatedModels: null
  })

  return {
    ...crud
  }
})

