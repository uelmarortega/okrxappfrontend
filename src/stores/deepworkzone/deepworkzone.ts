// npm dependencies
import { defineStore } from 'pinia'
import axios, { type AxiosResponse } from 'axios'
import { ref } from 'vue'

// types
import type {
  DeepWorkZoneSessionHistory,
  DeepWorkZoneUserStat,
  DeepWorkZoneUserStatParams,
  DeepWorkZoneSessionHistoryParams
} from '@/types/DeepWorkZone/DeepWorkZone'

const DEEPWORKZONE_BASE = `${import.meta.env.VITE_BACKEND_URL}/api/deepworkzone`

function getDeepworkzoneHeaders(): Record<string, string> {
  const goteam_token = window.localStorage.getItem('goteam_token')
  const headers: Record<string, string> = {}
  if (goteam_token) {
    headers.goteam_token = goteam_token
  }
  return headers
}

function axiosCall<T>(path: string, params?: object) {
  return axios.get<T>(`${DEEPWORKZONE_BASE}${path}`, {
    params,
    headers: getDeepworkzoneHeaders()
  })
}

export const deepWorkZoneStore = defineStore('deepworkzone', () => {
  const user_stat = ref<DeepWorkZoneUserStat | null>(null)
  const session_history = ref<DeepWorkZoneSessionHistory | null>(null)
  const isLoading = ref(false)
  const isLoadingMore = ref(false)
  const sessionHistoryScrollTop = ref(0)

  function fetchUserStat(params: DeepWorkZoneUserStatParams) {
    return new Promise((resolve, reject) => {
      axiosCall<DeepWorkZoneUserStat>('/user-stat', params)
        .then((response: AxiosResponse<DeepWorkZoneUserStat>) => {
          user_stat.value = response.data
          resolve(response)
        })
        .catch((error: unknown) => {
          reject(error)
        })
    })
  }

  function fetchSessionHistory(params: DeepWorkZoneSessionHistoryParams) {
    isLoading.value = true
    return new Promise((resolve, reject) => {
      axiosCall<DeepWorkZoneSessionHistory>('/session-history', params)
        .then((response: AxiosResponse<DeepWorkZoneSessionHistory>) => {
          session_history.value = response.data
          resolve(response)
        })
        .catch((error: unknown) => {
          reject(error)
        })
        .finally(() => {
          isLoading.value = false
        })
    })
  }

  function fetchMoreSessions(params: DeepWorkZoneSessionHistoryParams) {
    if (isLoadingMore.value) return Promise.resolve()

    isLoadingMore.value = true
    return new Promise((resolve, reject) => {
      axiosCall<DeepWorkZoneSessionHistory>('/session-history', params)
        .then((response: AxiosResponse<DeepWorkZoneSessionHistory>) => {
          if (session_history.value && response.data) {
            session_history.value = {
              ...response.data,
              data: [...session_history.value.data, ...response.data.data]
            }
          }
          resolve(response)
        })
        .catch((error: unknown) => {
          reject(error)
        })
        .finally(() => {
          isLoadingMore.value = false
        })
    })
  }

  return {
    isLoading,
    isLoadingMore,
    user_stat,
    session_history,
    sessionHistoryScrollTop,
    fetchUserStat,
    fetchSessionHistory,
    fetchMoreSessions
  }
})
