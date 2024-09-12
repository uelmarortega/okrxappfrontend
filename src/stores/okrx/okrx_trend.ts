import { defineStore } from 'pinia'
import { ref, type Ref } from 'vue'
import axios from 'axios'
import type { OkrxTrend } from '@/types/Okrx/OkrxTrend'

export const okrxTrendStore = defineStore('okrx_trend', () => {
  const fetchQueue = ref<number[]>([])
  const entries = ref<OkrxTrend[]>([])
  const trendFetchHistories = ref<number[]>([])
  const isFetching = ref(false)

  // functions
  function fetch(okrx_ids: number[], force?: boolean) {
    if (force) {
      // remove okrx_ids from fetch history
      trendFetchHistories.value = trendFetchHistories.value.filter(i => !okrx_ids.includes(i))
    }

    fetchQueue.value.push(...okrx_ids)

    fetchTrends()
  }
  function fetchTrends() {
    if (!isFetching.value) {
      // fetch trends 
      isFetching.value = true

      let okrx_ids = fetchQueue.value.splice(0, 10) // fetch 10 at a time
      okrx_ids = okrx_ids.filter(okrx_id => !trendFetchHistories.value.find(i => i == okrx_id))

      if (okrx_ids.length > 0) {
        axios.get(`${import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''}/api/okrx_trends`, {
          params: {
            okrx_ids
          }
        })
        .then(({ data }) => {
          entries.value.push(...data)
          addTrendFetchHistories(okrx_ids)
          isFetching.value = false
          fetchTrends()
        })
        .finally(() => {
          isFetching.value = false
        })
      } else {
        isFetching.value = false
      }
    }
  }
  function addTrendFetchHistories(okrx_ids: number[]) {
    trendFetchHistories.value.push(...okrx_ids)
  }

  return {
    entries: entries as Ref<OkrxTrend[]>,
    fetch
  }
})
