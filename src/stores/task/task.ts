import useCrud from '@/composables/pinia/useCrud'
import type { Task } from '@/types/Task/Task'
import { defineStore } from 'pinia'
import { powerMoveStore } from '../power_moves/power_move'
import type { Ref } from 'vue'
import { userStore } from '../user'
import { taskLinkStore } from './task_link'
import useTask from '@/composables/utils/dothis/useTask'

export const taskStore = defineStore('task', () => {
  const crud = useCrud({
    resource: {
      identifier: 'task_id',
      path: 'tasks'
    },
    allowComplexProps: ['powerMoves'],
    seedRelatedModels: (task) => {
      if (task.power_moves) {
        powerMoveStore().merge(task.power_moves)
      }
      if (task.assignee) {
        userStore().insert(task.assignee)
      }
      if (task.task_links) {
        taskLinkStore().merge(task.task_links)
      }
    }
  })

  const post = (form: Form, abort_controller: AbortController | undefined = undefined) => {
    return new Promise((resolve, reject) => {
      crud.post(form, abort_controller)
      .then((data) => {
        resolve(data)
        // submit task to dothis.to
        useTask().submit(data as Task)
      })
      .catch(reject)
    })
  }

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

  /**
   * Assign Okrx Scoreboards
   */
  function assignOkrxScoreboards(task_id: number, form: Form) {
    return new Promise((resolve, reject) => {
      form.patch(`${import.meta.env.VITE_BACKEND_URL}/api/tasks/${task_id}/okrxs`)
      .then(({ data: { data } }: any) => {
        crud.insert(data)
        resolve(data)
      })
      .then(reject)
    })
  }

  return {
    ...crud,
    post,
    entries: crud.entries as Ref<Task[]>,
    listen,
    assignOkrxScoreboards
  }
})
