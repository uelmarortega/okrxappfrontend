// npm dependencies
import { defineStore } from 'pinia'
import axios from 'axios'
import { ref, computed } from 'vue'

// types
import type {
  DeepWorkZone,
  DeepWorkZoneParams,
  DeepWorkZoneUserStatData,
  DeepWorkZoneSessionHistoryData
} from '@/types/DeepWorkZone/DeepWorkZone'

export const deepWorkZoneStore = defineStore('deepworkzone', () => {
  const deepWorkZoneData = ref<DeepWorkZone | null>(null)
  const isLoading = ref(false)

  // Computed getters for easy access
  const userStat = computed<DeepWorkZoneUserStatData | null>(() => {
    return deepWorkZoneData.value?.user_stat?.data ?? null
  })

  const sessionHistory = computed<DeepWorkZoneSessionHistoryData[]>(() => {
    return deepWorkZoneData.value?.session_history?.data ?? []
  })

  const level = computed(() => {
    return userStat.value?.level ?? null
  })

  function fetchDeepWorkZone(params: DeepWorkZoneParams) {
    isLoading.value = true
    return new Promise((resolve, reject) => {
      axios
        .get(`${import.meta.env.VITE_BACKEND_URL}/api/deepworkzone`, { params })
        .then((response: any) => {
          deepWorkZoneData.value = response.data.data
          resolve(response)
        })
        .catch((error: any) => {
          reject(error)
        })
        .finally(() => {
          isLoading.value = false
        })
    })
  }

  function clear() {
    deepWorkZoneData.value = null
  }

  return {
    deepWorkZoneData,
    isLoading,
    userStat,
    sessionHistory,
    level,
    fetchDeepWorkZone,
    clear
  }
})
