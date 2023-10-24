import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { organizationStore } from './organization/organization'
import { profileStore } from './profile'
import { employmentRequirementStore } from './employment/employment_requirement'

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

      if (user.employment_requirement) {
        employmentRequirementStore().insert(user.employment_requirement)
      }
    }
  })

  return {
    ...crud
  }
})
