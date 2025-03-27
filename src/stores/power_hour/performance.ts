// npm dependencies
import { defineStore } from 'pinia'
import axios from 'axios'
import { ref } from 'vue'


// types
import type { Performance } from '@/types/PowerHour/Performance'

// composables
import useDateNavigation from '@/composables/utils/OneOnOne/useDateNavigation'
import useReportingDateNavigator from '@/composables/pinia/Reporting/useReportingDateNavigator'

export const performanceStore = defineStore('performance', () => {

  const userPerformance = ref<Performance>()

  // No CRUD available, third-party api has no identifier id in each item
  /**
  * PowerHour User Performance
  */
  function fetchUserPerformances(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/powerhour/performance`, { params })
        .then((data: any) => {
          userPerformance.value = data.data.data
          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  return {
    userPerformance,
    fetchUserPerformances,
    ...useDateNavigation(),
    ...useReportingDateNavigator()
  }
})
