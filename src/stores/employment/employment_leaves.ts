import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const employmentLeaveStore = defineStore('employment_leaves', () => {
  const crud = useCrud({
    resource: {
      identifier: 'employment_leave_id',
      path: 'employment_leaves'
    },
    allowComplexProps: true,
    seedRelatedModels: () => {}
  })

  return {
    ...crud
  }
})
