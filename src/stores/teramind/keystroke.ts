// npm dependencies
import { defineStore } from 'pinia'
import type { Ref } from 'vue'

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
    entries: crud.entries as Ref<Keystroke[]>,
  }
})
