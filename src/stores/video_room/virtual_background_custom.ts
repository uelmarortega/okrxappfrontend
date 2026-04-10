import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { VirtualBackgroundCustom } from '@/types/VideoRoom/VirtualBackgroundCustom'

export const virtualBackgroundCustomStore = defineStore('virtual_background_custom', () => {
  const crud = useCrud({
    resource: {
      identifier: 'virtual_background_custom_id',
      path: 'virtual_background_customs'
    }
  })

  return {
    ...crud,
    entries: crud.entries.value as VirtualBackgroundCustom[]
  }
})
