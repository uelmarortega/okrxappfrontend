// npm dependencies
import { defineStore } from 'pinia'

// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { Website } from '@/types/Teramind/Website'

export const websiteStore = defineStore('website', () => {
  const crud = useCrud({
    resource: {
      identifier: 'id',
      path: 'teramind/websites',
    },
  })

  return {
    ...crud,
    entries: crud.entries.value as Website[],
  }
})
