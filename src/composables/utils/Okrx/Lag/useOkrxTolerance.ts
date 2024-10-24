// npm dependencies
import { parseFromTimeZone } from 'date-fns-timezone'
import { differenceInDays, parseISO } from 'date-fns'

// composables
import useTimezone from '../../useTimezone'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import useFloat from '../../useFloat'

export default function useOkrxTolerance() {
  function getToleranceParams(
    okrx: any,
    current_waypoint?: OkrxWaypoint,
    target_waypoint?: OkrxWaypoint,
    date?: Date
  ) {
    const start_date = current_waypoint?.date || okrx.start_date
    const end_date = target_waypoint?.date || okrx.end_date

    const start_date_to_end_date_days_diff = differenceInDays(
      parseISO(end_date),
      parseISO(start_date)
    )

    const waypoint_increment =
      (target_waypoint?.value || okrx.target_value) - (current_waypoint?.value || okrx.start_value)
    const daily_increment =
      waypoint_increment != 0 && start_date_to_end_date_days_diff != 0
        ? waypoint_increment / start_date_to_end_date_days_diff
        : 0

    // stretch target
    const stretch_target_waypoint_increment =
      (target_waypoint?.stretch_target || okrx.stretch_target_to) -
      (current_waypoint?.stretch_target || okrx.stretch_target_from)
    const stretch_target_daily_increment =
      stretch_target_waypoint_increment != 0
        ? stretch_target_waypoint_increment / start_date_to_end_date_days_diff
        : 0

    let target_date = date || new Date()
    const converted_start_date = parseFromTimeZone(start_date, {
      timeZone: useTimezone().getCurrentOrganizationTimezone()
    })
    const converted_end_date = parseFromTimeZone(end_date, {
      timeZone: useTimezone().getCurrentOrganizationTimezone()
    })

    if (converted_end_date.getTime() < target_date.getTime()) {
      target_date = converted_end_date
    }

    const start_date_to_current_date_diff = differenceInDays(target_date, converted_start_date)

    const current_target_value =
      (current_waypoint?.value || okrx.start_value) +
      start_date_to_current_date_diff * daily_increment

    return {
      start_value: current_waypoint?.value || okrx.start_value,
      start_date,
      target_value: target_waypoint?.value || okrx.target_value,
      end_date,
      start_date_to_end_date_days_diff,
      start_date_to_current_date_diff,
      waypoint_increment,
      daily_increment,

      // stretch target
      stretch_target_from: current_waypoint?.stretch_target || okrx.stretch_target_from,
      stretch_target_to: target_waypoint?.stretch_target || okrx.stretch_target_to,
      stretch_target_waypoint_increment,
      stretch_target_daily_increment,

      // current
      current_target_value: useFloat().customParseFloat(current_target_value),
      current_stretch_target_value:
        (current_waypoint?.stretch_target || okrx.stretch_target_from) +
        start_date_to_current_date_diff * stretch_target_daily_increment
    }
  }

  function getTolerance(
    start_value: number,
    current_value: number,
    target_value: number,
    current_target_value: number
  ) {
    if (start_value > target_value) {
      const target_diff = current_value - current_target_value

      return (target_diff / current_target_value) * 100
    } else {
      const target_diff = current_target_value - current_value
      return (target_diff / current_target_value) * 100
    }
  }

  function getToleranceClasses(
    okrx: Okrx,
    current_value: number,
    current_stretch_target: number,
    tolerance: number
  ) {
    let bg_class
    let color

    if (okrx.enable_stretch_target && okrx.current_value >= current_stretch_target) {
      bg_class = 'bg-meet-exceed-stretch-target'
      color = '#08c067'
    } else if (tolerance <= okrx.warning_tolerance_from) {
      bg_class = 'bg-success'
      color = '#34d188'
    } else if (tolerance >= okrx.warning_tolerance_from && tolerance <= okrx.warning_tolerance_to) {
      bg_class = 'bg-[#f6c23e]'
      color = '#f6c23e'
    } else if (tolerance > okrx.warning_tolerance_to) {
      bg_class = 'bg-danger'
      color = '#ff4e66'
    } else {
      bg_class = '#9ca0b1c4'
      color = '#9ca0b1'
    }

    return {
      bg_class,
      color
    }
  }

  function getTopBackgroundClasses(okrx: Okrx, tolerance: number) {
    let bg_class
    let text_color

    if (okrx.start_value < okrx.target_value) {
      if (okrx.current_value <= okrx.start_value) {
        if (tolerance > okrx.warning_tolerance_from && tolerance <= okrx.warning_tolerance_to) {
          bg_class = 'bg-[#f6c23e1a]'
          text_color = 'text-[#f6c23e]'
        } else if (tolerance != 0) {
          bg_class = 'bg-[#FEE2E2]'
          text_color = 'text-danger'
        }
      }
    } else {
      if (okrx.current_value >= okrx.start_value) {
        if (tolerance >= okrx.warning_tolerance_from && tolerance <= okrx.warning_tolerance_to) {
          bg_class = 'bg-[#f6c23e1a]'
          text_color = 'text-[#f6c23e]'
        } else {
          bg_class = 'bg-[#FEE2E2]'
          text_color = 'text-danger'
        }
      }
    }

    return {
      bg_class,
      text_color
    }
  }

  return {
    getToleranceParams,
    getTolerance,
    getToleranceClasses,
    getTopBackgroundClasses
  }
}
