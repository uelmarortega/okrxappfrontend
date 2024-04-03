import useCrud from '@/composables/pinia/useCrud'
import { defineStore } from 'pinia'
import type { JobFamily } from '@/types/JobFamily/JobFamily'
import type { Ref } from 'vue'

export const jobFamilyStore = defineStore('job_family', () => {


  const crud = useCrud({
    resource: {
      identifier: 'job_family_id',
      path: 'job_families'
    },
  })



  return {
    ...crud,
    entries: crud.entries as Ref<JobFamily[]>,
  }
})
