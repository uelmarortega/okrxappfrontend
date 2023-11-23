// npm dependencies
import { defineStore } from 'pinia'

// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { UserRole } from '@/types/User/Role/UserRole'
import { userStore } from '../user'


export const userRoleStore = defineStore('user_role', () => {
  const crud = useCrud({
    resource: {
      identifier: 'user_role_id',
      path: 'user_roles'
    },
    allowComplexProps: ['user'],
    seedRelatedModels: (model) => {
      if (model.user) {
        userStore().insert(model.user)
      }
    }
  })

  return {
    ...crud,
    entries: crud.entries.value as UserRole[],
  }
})
