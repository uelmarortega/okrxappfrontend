import useCrud from '@/composables/pinia/useCrud'
import type { Task } from '@/types/Task/Task'
import { defineStore } from 'pinia'
import { powerMoveStore } from '../power_moves/power_move'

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
      }
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as Task[],
    listen
  }
})
