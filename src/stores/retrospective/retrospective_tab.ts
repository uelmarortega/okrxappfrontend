import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { RetrospectiveTab } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveTab'
import { retrospectiveEntryStore } from './retrospective_entry'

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

  return {
    ...crud,
    entries: crud.entries.value as RetrospectiveTab[],
  }
})
