// composables
import useCrud from '@/composables/pinia/useCrud'

// npm dependencies
import { defineStore } from 'pinia'

// types
import type { ReleaseNote } from '@/types/ReleaseNote/ReleaseNote'

export const releaseNoteStore = defineStore('release_note', () => {
  const crud = useCrud({
    resource: {
      identifier: 'id',
      path: 'release_notes'
    }
  })

  return {
    ...crud,
    entries: crud.entries.value as ReleaseNote[]
  }
})
