// composables
import type { Schedule } from '@/types/Schedule/Schedule'
import { format, parseISO } from 'date-fns'
import { zonedTimeToUtc } from 'date-fns-tz'

export default function useSchedule() {
  function formatTime(schedule: Schedule, time: string) {
    const date = zonedTimeToUtc(parseISO(format(new Date(), 'yyyy-MM-dd ') + time), schedule.timezone)
    return format(date, 'h:mm	a')
  }

  return {
    formatTime
  }
}
