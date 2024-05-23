import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import axios from 'axios'
import { ref } from 'vue'

import { authStore } from '@/stores/auth'

export const dashboardSettingStore = defineStore('dashboard_setting', () => {

  const currentUserSetting = ref(null)
  const currentUserLayout = ref('')
  const currentUserWidget = ref()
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

            //save the cols data here
            const colsString = ref<string>('');
            const extractCols = (node: any): number[] =>
              node.children?.flatMap(extractCols).concat(node.properties?.cols ?? []) || [];

            const layout = JSON.parse(data.layout);
            colsString.value = extractCols(layout).join('-');

            currentUserLayout.value = colsString.value
          }
          resolve(data)
        })
        .catch((error: any) => {
          reject(error)
        })
    })
  }

  /**
* Dashboard User Attendances
*/
  function fetchUserAttendances(params: any) {
    return new Promise((resolve, reject) => {
      axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/sessions/report`, { params })
        .then((data: any) => {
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
    fetchUserAttendances,
    currentUserSetting,
    currentUserLayout,
    currentUserWidget,
  }
})

