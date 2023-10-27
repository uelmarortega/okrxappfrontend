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

  const deactivateUser  = (
    id: number,
    abort_controller = null,
    immediate: boolean = false
  ) => {
    return new Promise((resolve, reject) => {
      axios
        .post(import.meta.env.VITE_BACKEND_URL + `/api/users/` + id+`/deactivate`, {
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
  

  const reactivateUser  = (
    id: number,
    abort_controller = null,
    immediate: boolean = false
  ) => {
    return new Promise((resolve, reject) => {
      axios
        .post(import.meta.env.VITE_BACKEND_URL + `/api/users/` + id+`/reactivate`, {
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
    deactivateUser,
    reactivateUser
  }
})
