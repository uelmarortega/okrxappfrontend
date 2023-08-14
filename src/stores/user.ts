import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { organizationStore } from './organization/organization'

export const userStore = defineStore('user', () => {
  const crud = useCrud({
    resource: {
      identifier: 'user_id',
      path: '/api/users',
    },
    allowComplexProps: true,
    seedRelatedModels: (user) => {
      if (user.organizations) {
        user.organizations.forEach((organization: any) => {
          organizationStore().insert(organization)
        })
      }
    }
  })

  return {
    ...crud,
  }
})