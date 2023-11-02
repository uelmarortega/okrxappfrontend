import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const employmentRequirementStore = defineStore('employment_requirement', () => {
  
  
  const crud = useCrud({
    resource: {
      identifier: 'employment_requirement_id',
      path: 'employment_requirements'
    },
    allowComplexProps: true,
    seedRelatedModels: () => {
    }
  })

  


  return {
    ...crud
  }
})