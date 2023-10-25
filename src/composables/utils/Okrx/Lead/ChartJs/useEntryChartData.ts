import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import { addDays, format, parseISO } from 'date-fns'
import type { Okrx } from '@/types/Okrx/Okrx'
import useOkrxTargetValue from '../useOkrxTargetValue'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'
import useOkrxTolerance from '../useOkrxTolerance'

export default function useEntryChartData() {
  function getNoneDailyChartData(
    okrx: Okrx,
    okrx_waypoints: OkrxWaypoint[],
    okrx_entries: OkrxEntry[]
  ) {
    const data: Array<object> = []
    let start_date = parseISO(okrx.start_date)
    const end_date = parseISO(okrx.end_date)
    let cumulative_value = 0
    let current_waypoint

    while (start_date.getTime() <= end_date.getTime()) {
      const date = start_date

      const entry = okrx_entries.find((i) => start_date.getTime() === parseISO(i.date).getTime())
      const _current_waypoint = okrx_waypoints.find(
        (waypoint) =>
          parseISO(waypoint.date).getTime() <= date.getTime() &&
          parseISO(waypoint.date_to || '').getTime() >= date.getTime()
      )

      if (!current_waypoint) {
        current_waypoint = _current_waypoint
      }

      if (current_waypoint?.okrx_waypoint_id !== _current_waypoint?.okrx_waypoint_id) {
        current_waypoint = _current_waypoint
        cumulative_value = 0
      }

      if (entry) {
        cumulative_value += entry.value
        data.push({
          y: cumulative_value,
          x: format(date, 'yyyy-MM-dd'),
          ...getToleranceAttributes(okrx, cumulative_value, date, current_waypoint)
        })
      } else {
        data.push({
          y: cumulative_value,
          x: format(date, 'yyyy-MM-dd'),
          ...getToleranceAttributes(okrx, cumulative_value, date, current_waypoint)
        })
      }

      start_date = addDays(start_date, 1)
    }

    return data
  }

  function getToleranceAttributes(
    okrx: Okrx,
    current_value: number,
    date: Date,
    waypoint?: OkrxWaypoint
  ) {
    let target_value = 0

    if (waypoint) {
      target_value = useOkrxTargetValue().getCurrentTargetValue(okrx, waypoint, date)
    }

    const tolerance = useOkrxTolerance().getTolerance(okrx, current_value, target_value)
    const color = useOkrxTolerance().getToleranceClasses(okrx, tolerance).color

    if (new Date().getTime() < date.getTime()) {
      return { target_value, color: '#d7d7d7' }
    } else if (target_value == 0) {
      return { target_value: 0, color: '#d7d7d7' }
    } else {
      return { color, target_value, tolerance, operator: okrx.operator }
    }
  }

  return {
    getNoneDailyChartData
  }
}
