import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { organizationStore } from './organization/organization'
import { profileStore } from './profile'
import { employmentDetailsStore } from './employment/employment_details'

export const userStore = defineStore('user', () => {
  const crud = useCrud({
    resource: {
      identifier: 'user_id',
      path: 'users'
    },
    allowComplexProps: true,
    seedRelatedModels: (user) => {
      if (user.organizations) {
        user.organizations.forEach((organization: any) => {
          organizationStore().insert(organization)
        })
      }

      if (user.profile) {
        profileStore().insert(user.profile)
      }
      if (user.employment_details) {
        employmentDetailsStore().insert(user.employment_details)
      }
    }
  })

  return {
    ...crud
  }
})
