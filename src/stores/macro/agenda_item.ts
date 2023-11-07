import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { authStore } from '../auth'
import type { AgendaItem } from '@/types/Macro/AgendaItem'

export const agendaItemStore = defineStore('agenda_item', () => {
  const crud = useCrud({
    resource: {
      identifier: 'agenda_item_id',
      path: 'agenda_items'
    },
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (agenda_itemable_id: number, agenda_itemable_type: string) => {
    const channel_name = `organizations.${authStore().currentOrganization
      ?.organization_id}.agenda_items.${agenda_itemable_id}.${agenda_itemable_type}`

    crud.listen(channel_name).then((channel) => {
      if (!channel.existing) {
        channel.private_channel
          .listen('.agendaItem.created', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.agendaItem.updated', (e: { model: any }) => {
            crud.insert(e.model)
          })
          .listen('.agendaItem.deleted', (e: { model: any }) => {
            crud.remove(e.model)
          })
      }
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as AgendaItem[],
    listen
  }
})
