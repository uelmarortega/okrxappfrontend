// npm dependencies
import { defineStore } from 'pinia'
import axios from 'axios'
import type { Ref } from 'vue'

// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { User } from '@/types/User/User'

// stores
import { organizationStore } from './organization/organization'
import { profileStore } from './profile'
import { employmentRequirementStore } from './employment/employment_requirement'
import { employmentProfileStore } from './employment/employment_profiles'
import { birdProfileStore } from './bird_profile'
import { loveLanguageStore } from './love_language'
import { employmentLeaveStore } from './employment/employment_leaves'
import { userLeaveStore } from './user_leave'
import { oauthProviderStore } from './oauth_provider'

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
      if (user.employment_profile) {
        employmentProfileStore().insert(user.employment_profile)
      }
      if (user.bird_profile) {
        birdProfileStore().insert(user.bird_profile)
      }
      if (user.love_language) {
        loveLanguageStore().insert(user.love_language)
      }
      if (user.user_leaves) {
        userLeaveStore().insert(user.user_leaves)
      }
      if (user.latest_user_leave) {
        userLeaveStore().insert(user.latest_user_leave)
      }
      if (user.oauth_providers) {
        oauthProviderStore().merge(user.oauth_providers)
      }
      if (user.employment_leaves) {
        user.employment_leaves.forEach((i: any) => {
          employmentLeaveStore().insert(i)
        })
      }
    }
  })

  const deactivateUser = (id: number, abort_controller: AbortController | null = null) => {
    return new Promise((resolve, reject) => {
      axios
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/users/` + id + `/deactivate`, {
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

  const reactivateUser = (id: number, abort_controller: AbortController | null = null) => {
    return new Promise((resolve, reject) => {
      axios
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/users/` + id + `/reactivate`, {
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

  const resendInvitation = (
    id: number,
    form: Form,
    abort_controller: AbortController | undefined = undefined
  ) => {
    return new Promise((resolve, reject) => {
      form
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/users/` + id + `/resend_invitation`, {
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data: { data } }: any) => {
          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  const acknowledgeAvatar = (
    id: number,
    form: { post: (arg0: string, arg1: { signal: any }) => Promise<{ data: { data: any } }> },
    abort_controller: AbortController | null = null
  ) => {
    return new Promise((resolve, reject) => {
      form
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/users/` + id + `/avatar/acknowledge`, {
          signal: abort_controller ? abort_controller.signal : undefined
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

  const removeAvatar = (id: number, abort_controller: AbortController | null = null) => {
    return new Promise((resolve, reject) => {
      axios
        .post(`${import.meta.env.VITE_BACKEND_URL}/api/users/` + id + `/avatar/remove_picture`, {
          signal: abort_controller ? abort_controller.signal : undefined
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

  function listen(user_id: number) {
    return crud.listen(`users.${user_id}`).then((channel) => {
      channel.private_channel.listen('.employmentProfile.updated', (e: any) => {
        employmentProfileStore().insert(e.model)
      })
    })
  }

  return {
    ...crud,
    acknowledgeAvatar,
    removeAvatar,
    entries: crud.entries as Ref<User[]>,
    deactivateUser,
    reactivateUser,
    resendInvitation,
    listen
  }
})
