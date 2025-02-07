// npm dependencies
import { defineStore } from 'pinia'
import type { Ref } from 'vue'

// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { AiUsage } from '@/types/AI/AiUsage'
import axios from 'axios'

export const aiUsageStore = defineStore('ai_usage', () => {
  const crud = useCrud({
    resource: {
      identifier: 'ai_usage_id',
      path: 'ai_usages'
    },
    allowComplexProps: true,
  })

  // functions
  function fetchStatistics(params: any) {
    return new Promise((resolve) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/ai_usages/statistics`, { params } ).then(({ data }) => {
        resolve(data)
      })
    })
  }

  return {
    ...crud,
    entries: crud.entries as Ref<AiUsage[]>,
    fetchStatistics,
  }
})
