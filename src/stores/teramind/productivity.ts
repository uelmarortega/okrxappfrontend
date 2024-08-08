// npm dependencies
import { defineStore } from 'pinia'
import axios from 'axios'
import { ref } from 'vue'

// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { Productivity } from '@/types/Teramind/Productivity'


export const productivityStore = defineStore('productivity', () => {

  const userProductivity = ref<Productivity>()
  const userPerDayProductivity = ref()

  const crud = useCrud({
    resource: {
      identifier: 'id',
      path: 'teramind/productivity',
    },
  })

  /**
  * Teramind User Activity
  */
  function fetchUserProductivities(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/teramind/productivity`, { params })
        .then((data: any) => {
          userProductivity.value = data.data
          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }


  /**
  * Teramind Total Average Day Productivity
  */
  function fetchUserDayProductivities(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/teramind/input-rate`, { params })
        .then(({ data: { data } }: any) => {
          userPerDayProductivity.value = data
          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  return {
    ...crud,
    userProductivity,
    userPerDayProductivity,
    fetchUserProductivities,
    fetchUserDayProductivities
    // entries: crud.entries.value as Application[],

  }
})
