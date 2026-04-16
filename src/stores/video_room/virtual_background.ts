import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { VirtualBackground } from '@/types/VideoRoom/VirtualBackground'

export const virtualBackgroundStore = defineStore('virtual_background', () => {
  const crud = useCrud({
    resource: {
      identifier: 'id',
      path: 'virtual_backgrounds'
    },
    allowComplexProps: ['file']
  })

  return {
    ...crud,
    entries: crud.entries.value as VirtualBackground[]
  }
})
