import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { oneOnOneUserStore } from './one_on_one_user'

export const oneOnOneStore = defineStore('one_on_one', () => {
  const crud = useCrud({
    resource: {
      identifier: 'one_on_one_id',
      path: 'one_on_ones'
    },
    allowComplexProps: ['schedule', 'one_on_one_client'],
    seedRelatedModels: (one_on_one) => {
      if (one_on_one.one_on_one_users) {
        one_on_one.one_on_one_users.forEach((oneOnOneUsers: any) => {
          oneOnOneUserStore().insert(oneOnOneUsers)
        })
      }
      
    }
  })

  return {
    ...crud
  }
})

