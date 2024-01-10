import useCrud from '@/composables/pinia/useCrud'
import type { TaskLink } from '@/types/Task/TaskLink'
import { defineStore } from 'pinia'
import type { Ref } from 'vue'
import { taskStore } from './task'
import type { Channel } from 'laravel-echo'

export const taskLinkStore = defineStore('task_link', () => {
  const crud = useCrud({
    resource: {
      identifier: 'task_link_id',
      path: 'task_links'
    },
    seedRelatedModels: (task_link) => {
      if (task_link.task) {
        taskStore().insert(task_link.task)
      }
      if (task_link.linked_task) {
        taskStore().insert(task_link.linked_task)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
      .listen('.taskLink.created', (e: { model: any }) => {
        crud.find(e.model.task_link_id, {
          eager_loads: ['task.assignee.profile', 'linkedTask.assignee.profile']
        })
      })
      .listen('.taskLink.updated', (e: { model: any }) => {
        crud.find(e.model.task_link_id, {
          eager_loads: ['task.assignee.profile', 'linkedTask.assignee.profile']
        })
      })
      .listen('.taskLink.deleted', (e: { model: any }) => {
        crud.remove(e.model)
      })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<TaskLink[]>,
    listen
  }
})
