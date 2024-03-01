import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { RetrospectiveFormat } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveFormat'
import { retrospectiveTabStore } from './retrospective_tab'

export const retrospectiveFormatStore = defineStore('retrospective_format', () => {
  const crud = useCrud({
    resource: {
      identifier: 'retrospective_format_id',
      path: 'retrospective_formats'
    },
    allowComplexProps: false,
    seedRelatedModels: (retrospective_format) => {
      if (retrospective_format.retrospective_tabs) {
        retrospectiveTabStore().insert(retrospective_format.retrospective_tabs)
      }
    }
  })

  /**
   * Listen to Broadcast Channel
   */
  const listen = (retrospective_format_id: number) => {
    crud.listen(retrospective_format_id).then((channel) => {
      if (!channel.existing) {
        retrospectiveTabStore().listen(channel.private_channel)
      }
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as RetrospectiveFormat[],
    listen
  }
})
