// npm dependencies
import { parseFromTimeZone } from 'date-fns-timezone'
import { parseISO } from 'date-fns'

// composables
import useTimezone from '../../useTimezone'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'

// store
import { okrxWaypointStore } from '@/stores/okrx/okrx_waypoint'

export default function useOkrxWaypoint() {
  function getWaypoints(okrx: Okrx): Array<OkrxWaypoint> {
    return okrxWaypointStore().entries.filter((i: OkrxWaypoint) => i.okrx_id == okrx.okrx_id).sort((a,b) => parseISO(a.date).getTime() - parseISO(b.date).getTime())
  }

  function getCurrentWaypoints(okrx: Okrx, okrx_waypoints: Array<OkrxWaypoint>): { current_waypoint?: OkrxWaypoint, target_waypoint?: OkrxWaypoint } {
    let currentDate = new Date()
    let current_waypoint

    const target_waypoint = okrx_waypoints.find((waypoint: any, index) => {
      const date = parseFromTimeZone(waypoint.date, {
        timeZone: useTimezone().getCurrentOrganizationTimezone()
      })
      if (date.getTime() >= currentDate.getTime()) {
        if (index > 0) {
          current_waypoint = okrx_waypoints[index - 1]
        }

        return waypoint
      }
    })

    return {
      current_waypoint,
      target_waypoint
    }
  }

  return {
    getWaypoints,
    getCurrentWaypoints,
  }
}