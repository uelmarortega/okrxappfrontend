import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { CoachingLog } from '@/types/Macro/CoachingLog'

export const coachingLogStore = defineStore('coaching_log', () => {
  const crud = useCrud({
    resource: {
      identifier: 'coaching_log_id',
      path: 'coaching_logs'
    },
    allowComplexProps: true,
  })

  return {
    ...crud,
    entries: crud.entries.value as CoachingLog[],
  }
})
