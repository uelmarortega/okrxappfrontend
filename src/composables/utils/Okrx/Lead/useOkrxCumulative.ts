// npm dependencies
import { parseFromTimeZone } from 'date-fns-timezone'

// composables
import useTimezone from '../../useTimezone'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'

// store
import { addDays, differenceInDays, format, parseISO } from 'date-fns'
import useFloat from '../../useFloat'
import useOkrxTargetValue from './useOkrxTargetValue'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'

export default function useOkrxCumulative() {
  function getCurrentCumulativeTarget(okrx: Okrx, okrx_waypoints: Array<OkrxWaypoint>): number {
    let total = 0
    const current_date = new Date()
    const goal_start_date = parseISO(okrx.start_date)
    const goal_end_date = parseISO(okrx.end_date)
    switch (okrx.frequency) {
      case 'daily':
        okrx_waypoints.map((i: OkrxWaypoint) => {
          i.daily_targets?.map((daily_target: any) => {
            if (current_date.getTime() > parseISO(daily_target.date).getTime()) {
              total += useFloat().customParseFloat(daily_target.value)
            }
          })
        })
        break
      default:
        okrx_waypoints.map((i: OkrxWaypoint) => {
          if (
            current_date.getTime() > parseISO(i.date).getTime() &&
            current_date.getTime() > parseISO(i.date_to || '').getTime()
          ) {
            total += useFloat().customParseFloat(i.value)
          } else if (current_date.getTime() > parseISO(i.date).getTime()) {
            const days_diff = differenceInDays(parseISO(i.date), current_date) + 1
            const increment_per_day = i.value / useOkrxTargetValue().getCurrentTargetValue(okrx, i)
            let current_index = 0
            const start_date = parseISO(i.date)
            const end_date = parseISO(i.date_to || '')

            while (days_diff > current_index) {
              var date = addDays(parseISO(i.date), current_index)
              if (
                okrx.frequency_days.find((x: any) => format(date, 'iiiiii') == x) &&
                goal_start_date.getTime() <= date.getTime() &&
                goal_end_date.getTime() >= date.getTime() &&
                start_date.getTime() <= date.getTime() &&
                end_date.getTime() >= date.getTime()
              ) {
                total += increment_per_day
              }
              current_index++
            }
          }
        })
        break
    }

    return total
  }

  function getOverallCumulativeTarget(okrx: Okrx, okrx_waypoints: Array<OkrxWaypoint>) {
    let total = 0
    switch (okrx.frequency) {
      case 'daily':
        okrx_waypoints.map((i) => {
          if (i.daily_targets) {
            i.daily_targets.map((daily_target: any) => {
              total += useFloat().customParseFloat(daily_target.value)
            })
          }
        })
        break
      default:
        okrx_waypoints.map((i) => {
          total += useFloat().customParseFloat(i.value)
        })
        break
    }
    return total
  }

  function getCumulativeProgress(okrx: Okrx, okrx_entries: OkrxEntry[]) {
    let total = 0

    okrx_entries.map((i: OkrxEntry) => {
      total += useFloat().customParseFloat(i.value)
    })

    return useFloat().customParseFloat(total)
  }

  return {
    getCurrentCumulativeTarget,
    getOverallCumulativeTarget,
    getCumulativeProgress,
  }
}
