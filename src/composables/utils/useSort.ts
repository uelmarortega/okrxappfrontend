// npm dependencies
import { isBefore, parseISO, startOfDay } from 'date-fns'

// store
import { taskPriorityStore } from '@/stores/task/task_priority'

export default function useSort() {
  function sortTaskPriorities(data: Array<object>, options?: { props?: any }): Promise<unknown> {
    return new Promise<void>((resolve, reject) => {
      /**
       * Filter tasks that are not catch ups
       */
      const sort_data: Array<object> = []
      const temp_task_priorities: Array<object> = []
      data.map((item: any, index: number) => {
        sort_data.push({
          task_priority_id: item.task_priority_id,
          order: index + 1,
          ...options?.props
        })

        if (!isBefore(parseISO(item.priority_date), startOfDay(new Date()))) {
          taskPriorityStore().insert({
            task_priority_id: item.task_priority_id,
            order: index + 1,
            ...options?.props
          })
        } else {
          // create a temporary task priority entry as a placeholder for the task
          const task_priority = {
            ...item,
            task_priority_id: 'temporary-' + item.task_priority_id,
            order: index + 1,
            is_catch_up: true,
            ...options?.props
          }

          taskPriorityStore().insert(task_priority)
          temp_task_priorities.push(task_priority)

          // update existing task priority to indicate that it has a catch up task
          taskPriorityStore().insert({
            task_priority_id: item.task_priority_id,
            has_catch_up: true
          })
        }
      })

      taskPriorityStore()
        .sort({
          sort_data
        })
        .then(() => {
          // remove temporary
          temp_task_priorities.map((item) => {
            taskPriorityStore().remove(item)
          })

          resolve()
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  return {
    sortTaskPriorities
  }
}
