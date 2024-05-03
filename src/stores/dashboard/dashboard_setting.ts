import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'

export const dashboardSettingStore = defineStore('dashboard_setting', () => {
  const crud = useCrud({
    resource: {
      identifier: 'dashboard_setting_id',
      path: 'dashboard_setting'
    },
    allowComplexProps: true,
    seedRelatedModels: () => { }
  })

  return {
    ...crud
  }
})
