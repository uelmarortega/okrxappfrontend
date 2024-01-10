import useCrud from '@/composables/pinia/useCrud'
import type { Task } from '@/types/Task/Task'
import { defineStore } from 'pinia'
import { powerMoveStore } from '../power_moves/power_move'
import type { Ref } from 'vue'
import { userStore } from '../user'
import { taskLinkStore } from './task_link'

export const taskStore = defineStore('task', () => {
  const crud = useCrud({
    resource: {
      identifier: 'task_id',
      path: 'tasks'
    },
    allowComplexProps: ['powerMoves'],
    seedRelatedModels: (task) => {
      if (task.power_moves) {
        task.power_moves.forEach((powerMove: any) => {
          powerMoveStore().insert(powerMove)
        })
      }
      if (task.assignee) {
        userStore().insert(task.assignee)
      }
      if (task.task_links) {
        taskLinkStore().merge(task.task_links)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (organization_id: Number) => {
    crud.listen(`organizations.${organization_id}.tasks`).then((channel) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.task.created', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.task.updated', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.task.deleted', (e: { model: any }) => {
            crud.remove(e.model)
          })

        taskLinkStore().listen(channel.private_channel)
      }
    })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<Task[]>,
    listen
  }
})
