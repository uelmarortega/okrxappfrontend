import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { organizationStore } from './organization/organization'
import { profileStore } from './profile'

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
    }
  })

  const resendInvitation = (
    id: number,
    form: { patch: (arg0: string, arg1: { signal: any }) => Promise<{ data: { data: any } }> },
    abort_controller = null,
    immediate: boolean = false
  ) => {
    return new Promise((resolve, reject) => {
      form
        .post(import.meta.env.VITE_BACKEND_URL + `/api/users/` + id+`/resend_invitation`, {
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data: { data } }) => {
          resolve(data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }


  return {
    ...crud,
    resendInvitation
  }
})
