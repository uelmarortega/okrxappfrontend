import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import axios from 'axios'

export const employmentDependentStore = defineStore('employment_dependents', () => {
  
  
  const crud = useCrud({
    resource: {
      identifier: 'employment_dependent_id',
      path: 'employment_dependents'
    },
    allowComplexProps: true,
    seedRelatedModels: () => {
    }
  })


  return {
    ...crud,
  }
})
