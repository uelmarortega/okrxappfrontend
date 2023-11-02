import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const employmentOffboardingStore = defineStore('employment_offboarding', () => {
  
  
  const crud = useCrud({
    resource: {
      identifier: 'employment_offboarding_id',
      path: 'employment_offboardings'
    },
    allowComplexProps: true,
    seedRelatedModels: () => {
    }
  })

  


  return {
    ...crud
  }
})