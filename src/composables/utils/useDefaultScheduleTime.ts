import { addMinutes, roundToNearestMinutes, format } from "date-fns";

const startTime = () => roundToNearestMinutes(new Date(), { nearestTo: 5 })
const endTime = () => addMinutes(startTime(), 30)

export const start_time = format(startTime(), 'HH:mm:ss')
export const end_time = format(endTime(), 'HH:mm:ss')
