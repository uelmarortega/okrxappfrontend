import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { userStore } from '../user'
import type { Channel } from 'laravel-echo'
import type { RetrospectiveActionItem } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveActionItem'
import { taskPriorityStore } from '../task/task_priority'
import { okrxStore } from '../okrx/okrx'

export const retrospectiveActionItemStore = defineStore('retrospective_action_item', () => {
  const crud = useCrud({
    resource: {
      identifier: 'retrospective_action_item_id',
      path: 'retrospective_action_items'
    },
    allowComplexProps: false,
    seedRelatedModels: (retrospective_action_item) => {
      if (retrospective_action_item.user) {
        userStore().insert(retrospective_action_item.user)
      }
      if (retrospective_action_item.task_priority) {
        taskPriorityStore().insert(retrospective_action_item.task_priority)
      }
      if (retrospective_action_item.okrx) {
        okrxStore().insert(retrospective_action_item.okrx)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (channel: Channel) => {
    channel
      .listen('.retrospectiveActionItem.created', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.retrospectiveActionItem.updated', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.retrospectiveActionItem.deleted', (e: { model: any }) => {
        crud.remove(e.model)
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
      crud
        .sort({ sort_data, abort_controller })
        .then(({ data }: any) => {
          sort_data.map((i: any) => {
            if (i.create_new) {
              crud.remove(i)
            }
          })

          crud.merge(data)

          resolve()
        })
        .catch(reject)
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as RetrospectiveActionItem[],
    listen,
    sort
  }
})
