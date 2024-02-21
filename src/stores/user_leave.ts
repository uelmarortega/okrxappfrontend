import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const userLeaveStore = defineStore('user_leave', () => {
  const crud = useCrud({
    resource: {
      identifier: 'user_leave_id',
      path: 'user_leaves'
    },
    allowComplexProps: true,
    seedRelatedModels: () => {}
  })

  return {
    ...crud
  }
})
