import useCrud from '@/composables/pinia/useCrud'
import type { File } from '@/types/File'
import { defineStore } from 'pinia'

export const fileStore = defineStore('file', () => {
  const crud = useCrud({
    resource: {
      identifier: 'file_id',
      path: 'files'
    },
  })

  return {
    ...crud,
    entries: crud.entries.value as File[],
  }
})
