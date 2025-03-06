// npm dependencies
import { defineStore } from 'pinia'
import type { Ref } from 'vue'

// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { Ranking } from '@/types/PowerHour/Ranking'

export const rankingStore = defineStore('ranking', () => {
  const crud = useCrud({
    resource: {
      identifier: 'id',
      path: 'powerhour/ranking',
    },
  })

  return {
    ...crud,
    entries: crud.entries as Ref<Ranking[]>,
  }
})
