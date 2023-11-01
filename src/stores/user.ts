import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { organizationStore } from './organization/organization'
import { profileStore } from './profile'
import axios from 'axios'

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


  
  const acknowledgeAvatar = (
    id: number,
    form: { post: (arg0: string, arg1: { signal: any }) => Promise<{ data: { data: any } }> },
    abort_controller = null,
    immediate: boolean = false
  ) => {
    return new Promise((resolve, reject) => {
      form
        .post(import.meta.env.VITE_BACKEND_URL + `/api/users/` + id+`/avatar/acknowledge`, {
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data: { data } }) => {
          crud.insert(data)
          resolve(data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  const removeAvatar = (
    id: number,
    abort_controller = null,
    immediate: boolean = false
  ) => {
    return new Promise((resolve, reject) => {
      axios
        .post(import.meta.env.VITE_BACKEND_URL + `/api/users/` + id+`/avatar/remove_picture`, {
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data: { data } }) => {
          crud.insert(data)
          resolve(data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  return {
    ...crud,
    acknowledgeAvatar,
    removeAvatar
  }
})
