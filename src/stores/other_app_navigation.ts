// npm dependencies
import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

// composables
import useCrud from '@/composables/pinia/useCrud'

export interface OtherApp {
  id: number
  name: string
  description: string
  icon: string | null
  url: string
}

export const otherAppNavigationStore = defineStore('other_app_navigation', () => {
  const crud = useCrud({
    resource: {
      identifier: 'id',
      path: 'other_apps'
    },
    allowComplexProps: true,
    seedRelatedModels: null
  })

  const loading = ref(false)

  function fetchAll() {
    loading.value = true
    return new Promise((resolve, reject) => {
      axios
        .get(
          `${
            import.meta.env.VITE_ENV === 'local' ? import.meta.env.VITE_BACKEND_URL : ''
          }/api/other_apps`
        )
        .then(({ data }) => {
          crud.merge(data.data)
          resolve(data)
        })
        .catch((error) => {
          reject(error)
        })
        .finally(() => {
          loading.value = false
        })
    })
  }

  return {
    ...crud,
    loading,
    fetchAll
  }
})
