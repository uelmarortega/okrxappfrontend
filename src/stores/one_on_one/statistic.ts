// npm dependencies
import { ref } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios'

export const oneOnOneStatisticStore = defineStore('one_on_one_statistic', () => {

  //states
  const statistics: any = ref({})

  const fetch = (params: any = {}): Promise<unknown> | undefined => {
    return new Promise((resolve, reject) => {

      axios
        .get(import.meta.env.VITE_BACKEND_URL + '/api/one_on_ones/statistics/numbers', { params })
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
