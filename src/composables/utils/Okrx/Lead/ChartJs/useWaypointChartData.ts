import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import { addDays, format, parseISO } from 'date-fns'
import type { Okrx } from '@/types/Okrx/Okrx'
import useOkrxTargetValue from '../useOkrxTargetValue'

export default function useWaypointChartData() {
  function getNoneDailyChartData(okrx: Okrx, okrxWaypoints: OkrxWaypoint[]) {
    const data: Array<object> = []

    okrxWaypoints.forEach((okrx_waypoint) => {
      let waypoint_start_date = parseISO(okrx_waypoint.date)
      const end_date = parseISO(okrx_waypoint.date_to || '')
      const daily_increment =
        okrx_waypoint.value / useOkrxTargetValue().getTotalOfEnabledDays(okrx, okrx_waypoint)
      let current_index = 0
      const okrx_start_date = parseISO(okrx.start_date)
      const okrx_end_date = parseISO(okrx.end_date)

      while (waypoint_start_date.getTime() <= end_date.getTime()) {
        let value = 0

        if (
          okrx_start_date.getTime() <= waypoint_start_date.getTime() &&
          okrx_end_date.getTime() >= waypoint_start_date.getTime()
        ) {
          if (okrx.frequency_days.find((x: any) => x === format(waypoint_start_date, 'iiiiii'))) {
            current_index++
          }
          value = current_index * daily_increment
        } else if (okrx_end_date.getTime() < waypoint_start_date.getTime()) {
          value = current_index * daily_increment
        }

        data.push({
          name: format(waypoint_start_date, 'iiii'),
          y: value,
          x: format(waypoint_start_date, 'yyyy-MM-dd')
        })

        waypoint_start_date = addDays(waypoint_start_date, 1)
      }
    })

    return data
  }

  return {
    getNoneDailyChartData
  }
}
