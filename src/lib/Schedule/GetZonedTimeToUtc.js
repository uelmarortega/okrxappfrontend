import { format, parseISO } from 'date-fns'
import { zonedTimeToUtc } from 'date-fns-tz'

export default function getZonedTimeToUtc(schedule, time) {
  return zonedTimeToUtc(parseISO(format(new Date(), 'yyyy-MM-dd ') + (time || '00:00:00')), schedule.timezone)
}
