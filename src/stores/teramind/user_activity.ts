// npm dependencies
import { defineStore } from 'pinia'
import axios from 'axios'
import { ref } from 'vue'


// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { UserActivity } from '@/types/Teramind/UserActivity'


export const userActivityStore = defineStore('user_activity', () => {

  const userActivities = ref<UserActivity[]>([]);

  const crud = useCrud({
    resource: {
      identifier: 'id',
      path: 'teramind/activity',
    },
  })


  /**
  * Teramind Total Activity
  */
  function fetchUserActivities(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/teramind/activity`, { params })
        .then(({ data: { data } }: any) => {
          userActivities.value = data
          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  return {
    ...crud,
    userActivities,
    fetchUserActivities,

  }
})
