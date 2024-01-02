import useCrud from "@/composables/pinia/useCrud";
import { defineStore } from "pinia";
import { kpiWaypointStore } from './kpi_waypoint'
import type { Ref } from "vue";
import type { Kpi } from "@/types/Kpi/Kpi";

export const kpiStore = defineStore('kpi', () => {
  const crud = useCrud({
    resource: {
      identifier: 'kpi_id',
      path: 'kpis'
    },
    allowComplexProps: true,
    seedRelatedModels: (kpi) => {
      if (kpi.kpi_waypoints) {
        kpiWaypointStore().merge(kpi.kpi_waypoints)
      }
    }
  })

  return {
    ...crud,
    entries: crud.entries as Ref<Kpi[]>,
  }
})