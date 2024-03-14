// npm dependencies
import { defineStore } from 'pinia'

// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { Framework } from '@/types/Framework/Framework'
import { fileStore } from '../file/file'

export const frameworkStore = defineStore('framework', () => {
  const crud = useCrud({
    resource: {
      identifier: 'framework_id',
      path: 'frameworks',
    },
    allowComplexProps: ['files', 'one_on_ones'],
  })

  return {
    ...crud,
    entries: crud.entries.value as Framework[],
  }
})
