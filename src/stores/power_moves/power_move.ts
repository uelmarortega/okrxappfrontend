import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { okrxStore } from '../okrx/okrx'

export const powerMoveStore = defineStore('power-move', () => {
  const crud = useCrud({
    resource: {
      identifier: 'power_move_id',
      path: 'power_moves'
    },
    allowComplexProps: ['okrx'],
    seedRelatedModels: (power_move) => {
      if (power_move.okrx) {
        okrxStore().insert(power_move.okrx)
      }
    }
  })

  return {
    ...crud
  }
})
