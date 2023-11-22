import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const userPersonalGoal = defineStore('user_personal_goal', () => {
  const crud = useCrud({
    resource: {
      identifier: 'user_personal_goal_id',
      path: 'user_personal_goals'
    },
    allowComplexProps: true,
    seedRelatedModels: () => {}
  })

  return {
    ...crud
  }
})
