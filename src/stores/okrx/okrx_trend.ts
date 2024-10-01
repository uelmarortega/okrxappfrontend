import { defineStore } from 'pinia'
import { ref, type Ref } from 'vue'
import axios from 'axios'
import type { OkrxTrend } from '@/types/Okrx/OkrxTrend'

export const okrxTrendStore = defineStore('okrx_trend', () => {
  const fetchQueue = ref<number[]>([])
  const entries = ref<OkrxTrend[]>([])
  const trendFetchHistories = ref<number[]>([])

  // functions
  function fetch(okrx_ids: number[], force?: boolean) {
    if (force) {
      // remove okrx_ids from fetch history
      trendFetchHistories.value = trendFetchHistories.value.filter((i) => !okrx_ids.includes(i))
    }

    fetchTrends(okrx_ids)
  }
  function fetchTrends(okrx_ids: number[]) {
    okrx_ids = okrx_ids.filter((okrx_id) => !trendFetchHistories.value.find((i) => i == okrx_id))
    addTrendFetchHistories(okrx_ids)

    if (okrx_ids.length > 0) {
      axios
        .get(
          `${
            import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''
          }/api/okrx_trends`,
          {
            params: {
              okrx_ids
            }
          }
        )
        .then(({ data }) => {
          merge(data)
        })
    }
  }
  function addTrendFetchHistories(okrx_ids: number[]) {
    trendFetchHistories.value.push(...okrx_ids)
  }
  function merge(okrx_trends: OkrxTrend[]) {
    okrx_trends.map((entry: OkrxTrend) => {
      let match_found = false

      entries.value.map((i: { [x: string]: any }, index: number) => {
        if (i['okrx_id'] == entry['okrx_id']) {
          match_found = true
          const duplicate: any = { ...entry }
          delete duplicate['okrx_id']
          Object.assign(entries.value[index], duplicate)
        }
      })

      if (!match_found) {
        entries.value.push(entry)
      }
    })
  }

  return {
    entries: entries as Ref<OkrxTrend[]>,
    fetch,
    merge
  }
})
