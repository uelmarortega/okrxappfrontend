import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { retrospectiveUserStore } from './retrospective_user'

export const retrospectiveStore = defineStore('retrospective', () => {
  const crud = useCrud({
    resource: {
      identifier: 'retrospective_id',
      path: 'retrospectives'
    },
    allowComplexProps: false,
    seedRelatedModels: (retrospective) => {
      if (retrospective.retrospective_facilitators) {
        retrospective.retrospective_facilitators.forEach((retroUsers: any) => {
          retrospectiveUserStore().insert(retroUsers)
        })
      }
      
    }
  })

  return {
    ...crud
  }
})

