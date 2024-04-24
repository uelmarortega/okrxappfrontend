import useCrud from '@/composables/pinia/useCrud'
import type { File } from '@/types/File'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const fileStore = defineStore('file', () => {

  const fileStatus = ref<any>(null)
  
  const crud = useCrud({
    resource: {
      identifier: 'file_id',
      path: 'files'
    },
  })

  return {
    ...crud,
    entries: crud.entries.value as File[],
    fileStatus,
  }
})
