import { format, getWeekOfMonth, parseISO } from "date-fns"

export default function getFrequencyString(schedule) {
  var str = 'Every'
  var start_date = parseISO(schedule.start_date)

  if (schedule.frequency_number > 1) {
    str += ' ' + schedule.frequency_number
  }

  if (schedule.frequency_number > 1) {
    str += ' ' + schedule.frequency + 's'
  } else {
    str += ' ' + schedule.frequency
  }

  switch (schedule.frequency) {
    case 'day':
      // 
      break
    case 'week':
      str += ' on'
      if (schedule.frequency_days) {
        var days = [...schedule.frequency_days].sort((a, b) => a.day_of_week.localeCompare(b.day_of_week))
        days.map((day, index) => {
          if (index < days.length - 1 && index != 0) {
            str += ','
          } else if (index != 0) {
            str += ' and'
          }
          str += ' ' + day.name
        })
      }
      break
    case 'month':
      if (schedule.frequency_on == 'day-of-month') {
        str += ' on day ' + format(start_date, 'd') + ' of the month'
      } else {
        //var week_of_month = Math.floor((start_date.getDate()-1) / 7) + 1
        var week_of_month = getWeekOfMonth(start_date)
        var day_name = format(start_date, 'EEEE')

        var weeks = [
          'First',
          'Second',
          'Third',
          'Fourth',
          'Fifth'
        ]

        str += ' on the ' + weeks[week_of_month - 1] + ' ' + day_name + ' of the month'
      }
      break
    case 'year':
      if (schedule.frequency_on == 'day-of-month') {
        str += ' on day ' + format(start_date, 'd')
      } else {
        var week_of_month = getWeekOfMonth(start_date)
        var day_name = format(start_date, 'EEEE')

        var weeks = [
          'First',
          'Second',
          'Third',
          'Fourth',
          'Fifth'
        ]

        str += ' on the ' + weeks[week_of_month - 1] + ' ' + day_name
      }
      var start_date = parseISO(schedule.start_date)
      str += ' of ' + format(start_date, 'MMMM')
      break
  }

  return str

}