import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { RetrospectiveTab } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveTab'
import { retrospectiveEntryStore } from './retrospective_entry'
import type { Channel } from 'laravel-echo'

export const retrospectiveTabStore = defineStore('retrospective_tab', () => {
  const crud = useCrud({
    resource: {
      identifier: 'retrospective_tab_id',
      path: 'retrospective_tabs'
    },
    allowComplexProps: false,
    seedRelatedModels: (retrospective_tab) => {
      if (retrospective_tab.retrospective_entries) {
        retrospectiveEntryStore().merge(retrospective_tab.retrospective_entries)
      }
    }
  })

  const listen = (channel: Channel) => {
    channel
      .listen('.retrospectiveTab.created', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.retrospectiveTab.updated', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.retrospectiveTab.deleted', (e: { model: any }) => {
        crud.remove(e.model)
      })
  }

  return {
    ...crud,
    entries: crud.entries.value as RetrospectiveTab[],
    listen
  }
})
