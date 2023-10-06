import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const departmentStore = defineStore('department', () => {
  const crud = useCrud({
    resource: {
      identifier: 'department_id',
      path: 'departments'
    },
    allowComplexProps: false,
    seedRelatedModels: null
  })

  return {
    ...crud
  }
})
