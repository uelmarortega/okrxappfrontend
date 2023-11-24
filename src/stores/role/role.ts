// npm dependencies
import { defineStore } from 'pinia'

// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { Role } from '@/types/User/Role/Role'


export const roleStore = defineStore('role', () => {
  const crud = useCrud({
    resource: {
      identifier: 'role_id',
      path: 'roles'
    },
    allowComplexProps: ['limited_users', 'permissions'],
  })

  return {
    ...crud,
    entries: crud.entries.value as Role[],
  }
})
