import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const profileStore = defineStore('profile', () => {
  
  const crud = useCrud({
    resource: {
      identifier: 'user_id',
      path: 'users'
    },
    allowComplexProps: true,
    seedRelatedModels: () => {
    }
  })

  return {
    ...crud,
  }
})
