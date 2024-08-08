// npm dependencies
import { defineStore } from 'pinia'
import type { Ref } from 'vue'

// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { Application } from '@/types/Teramind/Application'

export const applicationStore = defineStore('application', () => {
  const crud = useCrud({
    resource: {
      identifier: 'id',
      path: 'teramind/applications',
    },
  })

  return {
    ...crud,
    entries: crud.entries as Ref<Application[]>,
  }
})
