import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import axios from 'axios'
import { ref } from 'vue'

import { authStore } from '@/stores/auth'

export const dashboardSettingStore = defineStore('dashboard_setting', () => {

  const currentUserSetting = ref(null)
  const crud = useCrud({
    resource: {
      identifier: 'dashboard_setting_id',
      path: 'dashboard_settings'
    },
    allowComplexProps: true,
    seedRelatedModels: () => { }
  })

  /**
  * Dashboard User Settings
  */
  function fetchUserDashboardSettings(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/users/${authStore().user?.user_id}/dashboard_setting`, { params })
        .then(({ data: { data } }: any) => {
          if (data) {
            currentUserSetting.value = data
          }
          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  return {
    ...crud,
    fetchUserDashboardSettings,
    currentUserSetting,
  }
})
