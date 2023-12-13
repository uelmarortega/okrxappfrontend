import useCrud from '@/composables/pinia/useCrud'
import axios from 'axios'
import { defineStore } from 'pinia'
import { userStore } from './user'

export const profileStore = defineStore('profile', () => {
  const crud = useCrud({
    resource: {
      identifier: 'profile_id',
      path: 'profiles'
    },
    allowComplexProps: true,
    seedRelatedModels: () => {}
  })

  const changePassword = (
    id: number,
    form: { patch: (arg0: string, arg1: { signal: any }) => Promise<{ data: { data: any } }> },
    abort_controller: AbortController | null = null
  ) => {
    return new Promise((resolve, reject) => {
      form
        .patch(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/users/` + id + `/password_change`, {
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

  // methods
  function acknowledgeAvatar(profile_id: number, file_key: string) {
    return new Promise((resolve, reject) => {
      axios.patch(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/profiles/${profile_id}/acknowledge_avatar`, { file_key: file_key })
      .then(({ data: { data } }: any) => {
        userStore().insert({
          user_id: data.user_id,
          profile: data
        })

        resolve(data)
      })
      .catch((err) => {
        reject(err)
      })
    })
  }
  function removeAvatar(profile_id: number) {
    return new Promise((resolve, reject) => {
      axios.patch(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/profiles/${profile_id}/remove_avatar`)
      .then(({ data: { data } }: any) => {
        userStore().insert({
          user_id: data.user_id,
          profile: data
        })

        resolve(data)
      })
      .catch((err) => {
        reject(err)
      })
    })
  }
  

  return {
    ...crud,
    changePassword,
    acknowledgeAvatar,
    removeAvatar
  }
})
