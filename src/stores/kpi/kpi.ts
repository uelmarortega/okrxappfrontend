import useCrud from "@/composables/pinia/useCrud";
import { defineStore } from "pinia";


export const kpiStore = defineStore('kpi', () => {
  const crud = useCrud({
    resource: {
      identifier: 'kpiable_id',
      path: 'kpis'
    },
    allowComplexProps: true,
    seedRelatedModels: null
  })

  return {
    ...crud,
    entries: crud.entries.value
  }
})