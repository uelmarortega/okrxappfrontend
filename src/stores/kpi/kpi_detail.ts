import useCrud from "@/composables/pinia/useCrud";
import type { KpiDetail } from "@/types/Kpi/KpiDetail";
import { defineStore } from "pinia";
import type { Ref } from "vue";

export const kpiDetailStore = defineStore('kpi_detail', () => {
  const crud = useCrud({
    resource: {
      identifier: 'kpi_detail_id',
      path: 'kpi_details'
    },
    allowComplexProps: true,
  })

  return {
    ...crud,
    entries: crud.entries as Ref<KpiDetail[]>,
  }
})