import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { huddleUserStore } from './huddle_user'

export const huddleStore = defineStore('huddle', () => {
  const crud = useCrud({
    resource: {
      identifier: 'huddle_id',
      path: 'api/huddles'
    },
    seedRelatedModels: (huddle) => {
      if (huddle.huddle_users) {
        huddleUserStore().merge(huddle.huddle_users)
      }
    }
  })

  return {
    ...crud
  }
})
