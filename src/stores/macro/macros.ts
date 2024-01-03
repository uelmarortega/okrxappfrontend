import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { Macros } from '@/types/Macro/Macros'

export const macrosStore = defineStore('macro', () => {
  const crud = useCrud({
    resource: {
      identifier: 'macro_id',
      path: 'macros'
    },
    allowComplexProps: ['meta'],
  })

  return {
    ...crud,
    entries: crud.entries.value as Macros[]
  }
})
