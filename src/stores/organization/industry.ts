import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { Industry } from '@/types/Industry/Industry'
import type { Ref } from 'vue'

export const industryStore = defineStore('industry', () => {

  const crud = useCrud({
    resource: {
      identifier: 'industry_id',
      path: 'industries'
    },
  })



  return {
    ...crud,
    entries: crud.entries as Ref<Industry[]>,
  }
})
