// npm dependencies
import { ref } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios'

export const retrospectiveStatisticStore = defineStore('retrospective_statistic', () => {

  //states
  const statistics: any = ref({})

  const fetch = (params: any = {}): Promise<unknown> | undefined => {
    return new Promise((resolve, reject) => {
      axios
        .get(import.meta.env.VITE_BACKEND_URL + '/api/retrospectives/macro_overview_statistics', { params })
        .then((response: any) => {
          statistics.value = response.data
          resolve(response)
        })
        .catch((error: any) => {
          reject(error)
        })
    })

  }

  return {
    fetch,
    statistics
  }
})
