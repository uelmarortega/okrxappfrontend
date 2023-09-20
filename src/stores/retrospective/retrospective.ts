import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { userStore } from '../user'

export const retrospectiveStore = defineStore('retrospective', () => {
  const crud = useCrud({
    resource: {
      identifier: 'retrospective_id',
      path: 'retrospectives'
    },
    allowComplexProps: false,
    seedRelatedModels: null
  })

  return {
    ...crud
  }
})

