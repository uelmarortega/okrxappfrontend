// npm dependencies
import { defineStore } from 'pinia'
import type { Ref } from 'vue'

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
    entries: crud.entries as Ref<Website[]>,
  }
})
