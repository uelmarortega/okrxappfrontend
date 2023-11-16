// composables
import useCrud from '@/composables/pinia/useCrud'

import { defineStore } from 'pinia'
import type { Reel } from '@/types/Reel/Reel'
import { userStore } from '../user'
export const reelStore = defineStore('reel', () => {
  const crud = useCrud({
    resource: {
      identifier: 'reel_id',
      path: 'reels'
    },
    allowComplexProps: ['files'],
    seedRelatedModels: (reel) => {
      if (reel.creator) {
        userStore().insert(reel.creator)
      }
    }
  })

  return {
    ...crud,
    entries: crud.entries.value as Reel[],
  }
})
