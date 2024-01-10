import useCrud from "@/composables/pinia/useCrud";
import type { KpiWaypoint } from "@/types/Kpi/KpiWaypoint";
import { defineStore } from "pinia";
import type { Ref } from "vue";


export const kpiWaypointStore = defineStore('kpi_waypoint', () => {
  const crud = useCrud({
    resource: {
      identifier: 'kpi_waypoint_id',
      path: 'kpi_waypoints'
    },
    allowComplexProps: true,
  })

  return {
    ...crud,
    entries: crud.entries as Ref<KpiWaypoint[]>,
  }
})