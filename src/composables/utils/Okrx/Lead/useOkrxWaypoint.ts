// npm dependencies
import { parseFromTimeZone } from 'date-fns-timezone'
import { parseISO } from 'date-fns'

// composables
import useTimezone from '../../useTimezone'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import type { Trend } from '@/types/Okrx/OkrxTrend'

// store
import { okrxWaypointStore } from '@/stores/okrx/okrx_waypoint'

export default function useOkrxWaypoint() {
  function getWaypoints(okrx: Okrx): Array<OkrxWaypoint> {
    return okrxWaypointStore()
      .entries.filter((i: OkrxWaypoint) => i.okrx_id == okrx.okrx_id)
      .sort((a, b) => parseISO(a.date).getTime() - parseISO(b.date).getTime())
  }

  function getCurrentWaypoint(okrx: Okrx, okrx_waypoints: Array<Trend>) {
    const currentDate = new Date()

    let waypoint = okrx_waypoints
      .slice(0)
      .reverse()
      .find((waypoint: any) => {
        const date = parseFromTimeZone(waypoint.date, {
          timeZone: useTimezone().getCurrentOrganizationTimezone()
        })

        if (date.getTime() <= currentDate.getTime()) {
          return true
        }
      })

    if (!waypoint && okrx_waypoints.length > 0) {
      waypoint = okrx_waypoints[0]
    }
    
    return waypoint
  }

  return {
    getWaypoints,
    getCurrentWaypoint
  }
}
