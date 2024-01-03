import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const organizationProfileStore = defineStore('organization_profile', () => {
  const crud = useCrud({
    resource: {
      identifier: 'organization_profile_id',
      path: 'organization_profile'
    },
    allowComplexProps: true,
    seedRelatedModels: null
  })

  return {
    ...crud
  }
})
