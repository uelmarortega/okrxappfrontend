import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const organizationStore = defineStore('organization', () => {
  const crud = useCrud({
    resource: {
      identifier: 'organization_id',
      path: 'organizations'
    },
    allowComplexProps: true,
    seedRelatedModels: null
  })

  return {
    ...crud
  }
})
