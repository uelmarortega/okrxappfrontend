import { format, parseISO } from "date-fns"
import { formatToTimeZone } from "date-fns-timezone"

export default function getZonedTimeToUtcString(schedule) {
    var date = parseISO(format(new Date(), 'yyyy-MM-dd ')+schedule.start_time)
    const format_str = ', [GMT]Z (z)'
    return format(date, 'h:mm a')+formatToTimeZone(parseISO(format(new Date(), 'yyyy-MM-dd ')+schedule.start_time), format_str, { timeZone: schedule.timezone })
}