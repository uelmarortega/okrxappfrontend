// npm dependencies
import { parseFromTimeZone } from 'date-fns-timezone'

// composables
import useTimezone from '../../useTimezone'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'

// store
import { okrxWaypointStore } from '@/stores/okrx/okrx_waypoint'
import { parseISO } from 'date-fns'

export default function useOkrxWaypoint() {
  function getWaypoints(okrx: Okrx, okrx_waypoints?: OkrxWaypoint[]): Array<OkrxWaypoint> {
    return [
      {
        name: 'A',
        value: okrx.start_value,
        date: okrx.start_date,
        stretch_target: okrx.stretch_target_from
      },
      ...(okrx_waypoints || okrxWaypointStore().entries).filter((i: OkrxWaypoint) => i.okrx_id == okrx.okrx_id),
      {
        name: 'B',
        value: okrx.target_value,
        date: okrx.end_date,
        stretch_target: okrx.stretch_target_to
      }
    ].sort((a, b) => parseISO(a.date).getTime() - parseISO(b.date).getTime())
  }

  function getCurrentWaypoints(
    okrx: Okrx,
    okrx_waypoints: Array<OkrxWaypoint>,
    date?: Date
  ): { current_waypoint?: OkrxWaypoint; target_waypoint?: OkrxWaypoint } {
    const currentDate = date || new Date()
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
    getCurrentWaypoints
  }
}
