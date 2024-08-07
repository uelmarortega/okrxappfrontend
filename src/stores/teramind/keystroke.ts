// npm dependencies
import { defineStore } from 'pinia'

// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { Keystroke } from '@/types/Teramind/Keystroke'

export const keystrokeStore = defineStore('keystroke', () => {
  const crud = useCrud({
    resource: {
      identifier: 'id',
      path: 'teramind/keystrokes',
    },
  })

  return {
    ...crud,
    entries: crud.entries.value as Keystroke[],
  }
})
