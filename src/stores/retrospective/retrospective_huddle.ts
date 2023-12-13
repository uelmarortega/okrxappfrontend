import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { RetrospectiveHuddle } from '@/types/Retrospective/RetrospectiveHuddle'
import { huddleStore } from '../huddle/huddle'

export const retrospectiveHuddleStore = defineStore('retrospective_huddle', () => {
  const crud = useCrud({
    resource: {
      identifier: 'retrospective_huddle_id',
      path: 'retrospective_huddles'
    },
    allowComplexProps: false,
    seedRelatedModels: (retrospective_huddle) => {
      if (retrospective_huddle.huddle) {
        huddleStore().insert(retrospective_huddle.huddle)
      }
    }
  })

  return {
    ...crud,
    entries: crud.entries.value as RetrospectiveHuddle[]
  }
})
