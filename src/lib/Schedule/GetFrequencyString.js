import { format, getWeekOfMonth, parseISO } from 'date-fns'

export default function getFrequencyString(schedule) {
  var str = 'Every'
  let start_date = parseISO(schedule.start_date)
  let week_of_month
  let weeks
  let day_name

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

        // some old data returns string instead of an array then we need to parse it first
        let daysArray = Array.isArray(schedule.frequency_days)
          ? schedule.frequency_days
          : JSON.parse(schedule.frequency_days);

        daysArray.sort((a, b) =>
          a.day_of_week.localeCompare(b.day_of_week)
        );

        daysArray.forEach((day, index) => {
          if (index < daysArray.length - 1 && index !== 0) {
            str += ',';
          } else if (index !== 0) {
            str += ' and';
          }
          str += ' ' + day.name;
        });
      }
      break
    case 'month':
      if (schedule.frequency_on == 'day-of-month') {
        str += ' on day ' + format(start_date, 'd') + ' of the month'
      } else {
        //var week_of_month = Math.floor((start_date.getDate()-1) / 7) + 1
        week_of_month = getWeekOfMonth(start_date)
        day_name = format(start_date, 'EEEE')

        weeks = ['First', 'Second', 'Third', 'Fourth', 'Fifth']

        str += ' on the ' + weeks[week_of_month - 1] + ' ' + day_name + ' of the month'
      }
      break
    case 'year':
      if (schedule.frequency_on == 'day-of-month') {
        str += ' on day ' + format(start_date, 'd')
      } else {
        week_of_month = getWeekOfMonth(start_date)
        day_name = format(start_date, 'EEEE')

        weeks = ['First', 'Second', 'Third', 'Fourth', 'Fifth']

        str += ' on the ' + weeks[week_of_month - 1] + ' ' + day_name
      }
      start_date = parseISO(schedule.start_date)
      str += ' of ' + format(start_date, 'MMMM')
      break
  }

  return str
}
