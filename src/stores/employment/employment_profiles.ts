import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import { userStore } from '../user'
import { ref } from 'vue'

export const employmentProfileStore = defineStore('employment_profiles', () => {
  const crud = useCrud({
    resource: {
      identifier: 'user_id',
      path: 'employment_profiles'
    },
    allowComplexProps: true,
    seedRelatedModels: (data) => {
      if (data.results_coach) {
        userStore().insert(data.results_coach)
      }
    }
  })
  const currentSelectedCoach = ref(null)
  const addOrganizationToUser = (
    id: number,
    form: { patch: (arg0: string, arg1: { signal: any }) => Promise<{ data: { data: any } }> },
    abort_controller: AbortController | null = null
  ) => {
    return new Promise((resolve, reject) => {
      form
        .patch(`${import.meta.env.VITE_BACKEND_URL}/api/users/` + id + `/link_client`, {
          signal: abort_controller ? abort_controller.signal : null
        })
        .then(({ data: { data } }) => {
          userStore().insert(data)
          resolve(data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  }

  return {
    ...crud,
    addOrganizationToUser,
    currentSelectedCoach
  }
})
