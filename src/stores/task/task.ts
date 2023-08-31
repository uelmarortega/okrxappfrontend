import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const taskStore = defineStore('task', () => {
  const crud = useCrud({
    resource: {
      identifier: 'task_id',
      path: 'api/tasks'
    },
    seedRelatedModels: (task) => {
      // 
    }
  })

  return {
    ...crud
  }
})
