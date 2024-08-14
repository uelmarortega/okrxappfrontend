// npm dependencies
import { defineStore } from 'pinia'
import type { Ref } from 'vue'

// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { Snapshot } from '@/types/Teramind/Snapshot'

export const snapshotStore = defineStore('snapshot', () => {

  const crud = useCrud({
    resource: {
      identifier: 'unix_timestamp',
      path: 'teramind/screen-snapshots',
    },
  })

  return {
    ...crud,
    entries: crud.entries as Ref<Snapshot[]>,
  }
})
