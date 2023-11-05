// npm dependencies
import { addDays, format, parseISO } from 'date-fns'

// types
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import type { Okrx } from '@/types/Okrx/Okrx'

export default function useOkrxTargetValue() {
  function getCurrentTargetValue(okrx: Okrx, currentWaypoint: OkrxWaypoint, date = new Date()) {
    const daily_increment = currentWaypoint.value / getTotalOfEnabledDays(okrx, currentWaypoint)
    /**
     * Calculate how many days have passed from start of the week
     */
    let days_passed = 0
    let current_waypoint_start_date = parseISO(currentWaypoint.date)
    const current_waypoint_end_date = parseISO(currentWaypoint.date_to || '')
    const lead_measure_start_date = parseISO(okrx.start_date)
    const lead_measure_end_date = parseISO(okrx.end_date)
    const current_date = date

    while (
      current_waypoint_start_date.getTime() <= current_date.getTime() &&
      current_waypoint_start_date.getTime() <= current_waypoint_end_date.getTime()
    ) {
      if (
        okrx.frequency_days.find((i: any) => format(current_waypoint_start_date, 'iiiiii') == i) &&
        lead_measure_start_date.getTime() <= current_waypoint_start_date.getTime() &&
        lead_measure_end_date.getTime() >= current_waypoint_start_date.getTime()
      ) {
        days_passed++
      }
      current_waypoint_start_date = addDays(current_waypoint_start_date, 1)
    }

    return days_passed * daily_increment
  }

  function getTotalOfEnabledDays(okrx: Okrx, currentWaypoint: OkrxWaypoint) {
    let start_date = parseISO(currentWaypoint.date)
    const end_date = parseISO(currentWaypoint.date_to || '')
    let enabled_days = 0
    const okrx_start_date = parseISO(okrx.start_date)
    const okrx_end_date = parseISO(okrx.end_date)
    while (start_date.getTime() <= end_date.getTime()) {
      if (
        okrx.frequency_days.find((x: any) => format(start_date, 'iiiiii') === x) &&
        okrx_start_date.getTime() <= start_date.getTime() &&
        okrx_end_date.getTime() >= start_date.getTime()
      ) {
        enabled_days++
      }
      start_date = addDays(start_date, 1)
    }

    return enabled_days
  }

  return {
    getCurrentTargetValue,
    getTotalOfEnabledDays
  }
}
