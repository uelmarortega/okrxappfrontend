// composables
import Status from '@/enum/modules/okrx/Status'
import type { Okrx } from '@/types/Okrx/Okrx'
import { parseISO } from 'date-fns'

export default function useOkrx() {
  function getIsInDateRange(okrx: Okrx, start_date: Date, end_date: Date) {
    const scoreboard_start_date = parseISO(okrx.start_date)
    const scoreboard_end_date = parseISO(okrx.end_date)

    if (
      scoreboard_start_date.getTime() >= start_date.getTime() &&
      scoreboard_start_date.getTime() <= end_date.getTime()
    ) {
      return true
    }

    if (
      scoreboard_end_date.getTime() >= start_date.getTime() &&
      scoreboard_end_date.getTime() <= end_date.getTime()
    ) {
      return true
    }

    if (
      scoreboard_start_date.getTime() < start_date.getTime() &&
      scoreboard_end_date.getTime() > end_date.getTime()
    ) {
      return true
    }
  }

  function checkAnyScoreboardRelevantChanges(okrx: Okrx, original_okrx: Okrx) {
    // compare these values:
    // current_value
    // start_value
    // target_value
    // warning_tolerance_from
    // warning_tolerance_to
    // lower_limit
    // upper_limit
    // enable_stretch_target
    // stretch_target_from
    // stretch_target_to
    // status

    return okrx.current_value != original_okrx.current_value
    || okrx.start_value != original_okrx.start_value
    || okrx.target_value != original_okrx.target_value
    || okrx.warning_tolerance_from != original_okrx.warning_tolerance_from
    || okrx.warning_tolerance_to != original_okrx.warning_tolerance_to
    || okrx.lower_limit != original_okrx.lower_limit
    || okrx.upper_limit != original_okrx.upper_limit
    || okrx.enable_stretch_target != original_okrx.enable_stretch_target
    || okrx.stretch_target_from != original_okrx.stretch_target_from
    || okrx.stretch_target_to != original_okrx.stretch_target_to
    || (okrx.status != original_okrx.status && okrx.status == Status.Active)
  }

  return {
    getIsInDateRange,
    checkAnyScoreboardRelevantChanges,
  }
}
