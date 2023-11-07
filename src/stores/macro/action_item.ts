import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { authStore } from '../auth'
import type { ActionItem } from '@/types/Macro/ActionItem'

export const actionItemStore = defineStore('action_item', () => {
  const crud = useCrud({
    resource: {
      identifier: 'action_item_id',
      path: 'action_items'
    },
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (actionable_id: number, actionable_type: string) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.action_items.${actionable_id}.${actionable_type}`

    crud.listen(channel_name).then((channel) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.actionItem.created', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.actionItem.updated', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.actionItem.deleted', (e: { model: any }) => {
            crud.remove(e.model)
          })
      }
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as ActionItem[],
    listen
  }
})
