import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { RetrospectiveFormat } from '@/types/Retrospective/RetrospectiveFormat/RetrospectiveFormat'
import { retrospectiveTabStore } from './retrospective_tab'
import axios from 'axios'

export const retrospectiveFormatStore = defineStore('retrospective_format', () => {
  const crud = useCrud({
    resource: {
      identifier: 'retrospective_format_id',
      path: 'retrospective_formats'
    },
    allowComplexProps: false,
    seedRelatedModels: (retrospective_format) => {
      if (retrospective_format.retrospective_tabs) {
        retrospectiveTabStore().merge(retrospective_format.retrospective_tabs)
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

  function fetchRetroFormatTemplates() {
    return new Promise((resolve, reject) => {
      axios
        .get(
          `${
            import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''
          }/api/retrospective_formats/templates`
        )
        .then((templates) => {
          resolve(templates.data)
        })
        .catch((error) => {
          console.log('error fetching retro formats', error)
          reject(error)
        })
    })
  }

  return {
    ...crud,
    entries: crud.entries.value as RetrospectiveFormat[],
    listen,
    fetchRetroFormatTemplates
  }
})
