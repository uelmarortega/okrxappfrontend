import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { Position } from '@/types/Position/Position'
import type { Ref } from 'vue'

export const positionStore = defineStore('position', () => {


  const crud = useCrud({
    resource: {
      identifier: 'position_id',
      path: 'positions'
    },
  })



  return {
    ...crud,
    entries: crud.entries as Ref<Position[]>,
  }
})
