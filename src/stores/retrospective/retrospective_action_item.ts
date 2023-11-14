import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { userStore } from '../user'
import type { Channel } from 'laravel-echo'
import type { RetrospectiveActionItem } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveActionItem'

export const retrospectiveActionItemStore = defineStore('retrospective_action_item', () => {
  const crud = useCrud({
    resource: {
      identifier: 'retrospective_action_item_id',
      path: 'retrospective_action_items'
    },
    allowComplexProps: false,
    seedRelatedModels: (retrospective_user) => {
      if (retrospective_user.user) {
        userStore().insert(retrospective_user.user)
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
