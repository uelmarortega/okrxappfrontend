// npm dependencies
import { format, parseISO, subDays } from 'date-fns'
import { defineStore } from 'pinia'
import { ref, type Ref } from 'vue'
import axios from 'axios'

// composables
import useCrud from '@/composables/pinia/useCrud'

// store
import { taskStore } from './task'
import { authStore } from '../auth'

import type { TaskPriority } from '@/types/Task/TaskPriority'
import useWeeklyPlanner from '@/composables/pinia/TaskPriority/useWeeklyPlanner'
import useDraggable from '@/composables/pinia/TaskPriority/useDraggable'
import { okrxStore } from '../okrx/okrx'
import { userStore } from '../user'
import useTask from '@/composables/utils/dothis/useTask'
import type { Task } from '@/types/Task/Task'
import { huddleUserStore } from '../huddle/huddle_user'
import type { HuddleUser } from '@/types/Huddle/HuddleUser'

export const taskPriorityStore = defineStore('task_priority', () => {
  const current_date = ref(format(new Date(), 'yyyy-MM-dd'))
  const previous_date = ref(format(subDays(new Date, 1), 'yyyy-MM-dd'))

  const crud = useCrud({
    resource: {
      identifier: 'task_priority_id',
      path: 'task_priorities'
    },
    allowComplexProps: true,
    seedRelatedModels: (task_priority) => {
      if (task_priority.task) {
        taskStore().insert(task_priority.task)
      }
      if (task_priority.user) {
        userStore().insert(task_priority.user)
      }
    }
  })

  const post = (form: Form, abort_controller: AbortController | undefined = undefined) => {
    return new Promise((resolve, reject) => {
      crud.post(form, abort_controller)
      .then((data: any) => {
        resolve(data)
        const is_synched_to_dothisto = huddleUserStore().entries.find((i: HuddleUser) => i.huddle_id == data.huddle_id && i.user_id == data.user_id)?.is_synched_to_dothisto

        if (data.task && is_synched_to_dothisto) {
          // submit task to dothis.to
          useTask().submit(data.task as Task)
        }
      })
      .catch(reject)
    })
  }

  const destroy = (id: number, params?: any, abort_controller: AbortController | null = null, immediate: boolean = false) => {
    const task_id = crud.entries.value.find(
      (task_priority: any) => task_priority.task_priority_id == id
    )?.task_id

    return new Promise((resolve, reject) => {
      crud
        .delete(id, params, abort_controller, immediate)
        .then(() => {
          /**
           * Get All related task priorities and mark the first earlier task priority as has_catch_up=false
           */
          const related_task_priorities = crud.entries.value
            .filter((task_priority: any) => task_priority.task_id == task_id)
            .sort(
              (a: any, b: any) =>
                parseISO(b.priority_date).getTime() - parseISO(a.priority_date).getTime()
            )
          const first_earlier_task_priority: any = related_task_priorities[0]

          if (first_earlier_task_priority) {
            crud.insert({
              task_priority_id: first_earlier_task_priority.task_priority_id,
              has_catch_up: false
            })
          }

          resolve(true)
        })
        .catch(reject)
    })
  }

  /**
   * Sort task priorities
   */
  const sort = ({
    sort_data,
    abort_controller
  }: {
    sort_data: Array<object>
    abort_controller?: AbortController
  }) => {
    return new Promise<void>((resolve, reject) => {
      axios
        .post(
          `${import.meta.env.VITE_BACKEND_URL}/api/task_priorities/sort`,
          {
            sort_data
          },
          {
            signal: abort_controller ? abort_controller.signal : undefined
          }
        )
        .then(({ data }) => {
          crud.merge(data.data)
          resolve()
        })
        .catch((err) => {
          reject(err)
        })
    })
  }

  /**
   * Listen to Broadcast Channel
   */
  const listen = (huddle_id: Number) => {
    crud
      .listen(
        `organizations.${authStore().currentOrganization
          ?.organization_id}.huddles.${huddle_id}.task_priorities`
      )
      .then((channel) => {
        if (!channel.existing) {
          channel.private_channel
            .listen('.taskPriority.created', (e: { model: any }) => {
              crud.insert(e.model)
            })
            .listen('.taskPriority.updated', (e: { model: any }) => {
              crud.insert(e.model)
            })
            .listen('.taskPriority.deleted', (e: { model: any }) => {
              crud.remove(e.model)
            })
        }
      })
  }

  /**
   * Move task priority to specific date
   */
  function moveToSpecificDate(id: number, form: any, abort_controller: any = null) {
    return new Promise((resolve, reject) => {
      form
        .patch(
          `${import.meta.env.VITE_BACKEND_URL}/api/task_priorities/${id}/move_to_specific_date`,
          {
            signal: abort_controller ? abort_controller.signal : null
          }
        )
        .then(({ data: { data } }: any) => {
          resolve(data)
          crud.merge(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  /**
   * Suggest Scoreboards
   */
  function getScoreboardSuggestions(task_title: string, huddle_id: number, user_id: number, abort_controller?: AbortController | undefined) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/task_priorities/suggest_scoreboards`, {
        params: {
          task_title,
          huddle_id,
          user_id
        },
        signal: abort_controller?.signal
      })
      .then(({ data: { data } }) => {
        resolve(data)
        okrxStore().merge(data)
      })
      .catch(reject)
    })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<TaskPriority[]>,
    current_date,
    previous_date,
    listen,
    post,
    delete: destroy,
    sort,
    moveToSpecificDate,
    getScoreboardSuggestions,
    ...useWeeklyPlanner(),
    ...useDraggable(),
  }
})
