// composables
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

  return {
    getIsInDateRange
  }
}
