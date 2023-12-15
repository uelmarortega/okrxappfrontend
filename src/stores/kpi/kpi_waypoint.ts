import useCrud from "@/composables/pinia/useCrud";
import { defineStore } from "pinia";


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
    entries: crud.entries.value
  }
})