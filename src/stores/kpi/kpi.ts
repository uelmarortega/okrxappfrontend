import useCrud from "@/composables/pinia/useCrud";
import { defineStore } from "pinia";
import { kpiWaypointStore } from './kpi_waypoint'

export const kpiStore = defineStore('kpi', () => {
  const crud = useCrud({
    resource: {
      identifier: 'kpi_id',
      path: 'kpis'
    },
    allowComplexProps: true,
    seedRelatedModels: (kpi) => {
      if (kpi.kpi_waypoints) {
        kpiWaypointStore().insert(kpi.kpi_waypoints)
      }
    }
  })

  return {
    ...crud,
    entries: crud.entries.value
  }
})