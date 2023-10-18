import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const sessionStore = defineStore('session', () => {
  const crud = useCrud({
    resource: {
      identifier: 'session_id',
      path: 'sessions'
    },
  })

  return {
    ...crud
  }
})
