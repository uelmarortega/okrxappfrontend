import useCrud from '@/composables/pinia/useCrud'
import { format } from 'date-fns'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const taskPriorityStore = defineStore('task_priority', () => {
  const current_date = ref(format(new Date(), 'yyyy-MM-dd'))

  const crud = useCrud({
    resource: {
      identifier: 'task_priority_id',
      path: 'api/task_priorities'
    },
    seedRelatedModels: (task_priority) => {
      // 
    }
  })

  return {
    ...crud,
    current_date
  }
})
