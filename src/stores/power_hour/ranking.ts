// npm dependencies
import { defineStore } from 'pinia'
import type { Ref } from 'vue'
import axios from 'axios'
import { ref } from 'vue'

// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { Ranking } from '@/types/PowerHour/Ranking'

export const rankingStore = defineStore('ranking', () => {

  const userRank = ref()
  const crud = useCrud({
    resource: {
      identifier: 'id',
      path: 'powerhour/ranking',
    },
  })

  function fetchUserRank(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/powerhour/ranking`, { params })
        .then((data: any) => {
          userRank.value = data.data.data[0]
          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<Ranking[]>,
    fetchUserRank,
    userRank,
  }
})
