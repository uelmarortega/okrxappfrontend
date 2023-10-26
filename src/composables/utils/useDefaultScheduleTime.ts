import { addMinutes, roundToNearestMinutes, format } from "date-fns";

let startTime = () => roundToNearestMinutes(new Date(), { nearestTo: 5 })
let endTime = () => addMinutes(startTime(), 30)

export const start_time = format(startTime(), 'HH:mm:ss')
export const end_time = format(endTime(), 'HH:mm:ss')
