// npm dependencies
import { defineStore } from 'pinia'
import type { Ref } from 'vue'

// composables
import useCrud from '@/composables/pinia/useCrud'

// types
import type { Activity } from '@/types/Activity/Activity'

export const activityStore = defineStore('activity', () => {

  const crud = useCrud({
    resource: {
      identifier: 'activity_id',
      path: 'activity_logs',
    },
  })

  return {
    ...crud,
    entries: crud.entries as Ref<Activity[]>,
  }
})
