import {
  addDays,
  addMonths,
  addWeeks,
  addYears,
  differenceInDays,
  differenceInMonths,
  differenceInWeeks,
  differenceInYears,
  endOfWeek,
  format,
  parseISO,
  setDate,
  startOfDay,
  startOfMonth,
  startOfWeek,
  startOfYear,
  subDays
} from 'date-fns'
import { utcToZonedTime } from 'date-fns-tz'

export default function getNextSchedule(schedule) {
  var date = _getNextSchedule(schedule)

  var zoned_is_recurring_until_date
  if (schedule.is_recurring_until_date) {
    zoned_is_recurring_until_date = utcToZonedTime(
      parseISO(schedule.is_recurring_until_date),
      schedule.timezone
    )

    if (date.getTime() > zoned_is_recurring_until_date.getTime()) {
      return null
    }
  }

  return date
}

function _getNextSchedule(schedule) {
  try {
    var today = startOfDay(new Date())
    var date_diff
    var intervals
    var _current_month
    var next_month
    var current_month
    var start_date_day_of_week

    if (!schedule.is_recurring) {
      var zoned_start_datetime = utcToZonedTime(
        parseISO(schedule.start_date + ' ' + schedule.start_time),
        schedule.timezone
      )

      if (startOfDay(new Date()).getTime() > startOfDay(zoned_start_datetime.getTime())) {
        return null
      }

      return zoned_start_datetime
    }

    var zoned_start_date = utcToZonedTime(parseISO(schedule.start_date), schedule.timezone)

    switch (schedule.frequency) {
      case 'day':
        date_diff = differenceInDays(today, zoned_start_date)
        intervals = date_diff / schedule.frequency_number

        return addDays(
          zoned_start_date,
          (Math.ceil(intervals) == intervals ? intervals + 1 : Math.ceil(intervals)) *
            schedule.frequency_number
        )
      case 'week':
        date_diff = differenceInWeeks(today, startOfWeek(zoned_start_date))
        intervals = date_diff / schedule.frequency_number

        var current_week = addWeeks(
          zoned_start_date,
          Math.floor(intervals) * schedule.frequency_number
        )

        var frequency_days = schedule.frequency_days.sort((a, b) => {
          return a.day_of_week.replace('day-', '') - b.day_of_week.replace('day-', '')
        })
        var today_current_day_of_week = today.getDay() + 1

        if (endOfWeek(current_week).getTime() > today.getTime()) {
          var day = frequency_days.find(
            (i) => i.day_of_week.replace('day-', '') >= today_current_day_of_week
          )
          if (day) {
            return addDays(startOfWeek(current_week), day.day_of_week.replace('day-', '') - 1)
          }
        }

        if (frequency_days.length > 0) {
          var next_week = addWeeks(
            zoned_start_date,
            (Math.ceil(intervals) == intervals ? intervals + 1 : Math.ceil(intervals)) *
              schedule.frequency_number
          )
          return addDays(
            startOfWeek(next_week),
            parseInt(frequency_days[0].day_of_week.replace('day-', '')) - 1
          )
        }
        break
      case 'month':
        date_diff = differenceInMonths(today, startOfMonth(zoned_start_date))
        intervals = date_diff / schedule.frequency_number

        current_month = addMonths(
          zoned_start_date,
          Math.floor(intervals) * schedule.frequency_number
        )

        switch (schedule.frequency_on) {
          case 'day-of-month':
            _current_month = setDate(current_month, zoned_start_date.getDate())
            if (current_month.getMonth() == _current_month.getMonth()) {
              if (_current_month.getTime() > today.getTime()) {
                return _current_month
              }
            }

            next_month = addMonths(
              zoned_start_date,
              (Math.ceil(intervals) == intervals ? intervals + 1 : Math.ceil(intervals)) *
                schedule.frequency_number
            )
            _current_month = setDate(next_month, zoned_start_date.getDate())
            return next_month.getMonth() == _current_month.getMonth() ? _current_month : null
          case 'day-of-week':
            start_date_day_of_week = format(zoned_start_date, 'c')

            _current_month = getDateWithDayOrder(
              current_month,
              getOrderOfDay(zoned_start_date),
              start_date_day_of_week
            )

            if (current_month.getMonth() == _current_month.getMonth()) {
              if (_current_month.getTime() > today.getTime()) {
                return _current_month
              }
            }

            next_month = addMonths(
              zoned_start_date,
              (Math.ceil(intervals) == intervals ? intervals + 1 : Math.ceil(intervals)) *
                schedule.frequency_number
            )
            return getDateWithDayOrder(
              next_month,
              getOrderOfDay(zoned_start_date),
              start_date_day_of_week
            )
        }
        break
      case 'year':
        date_diff = differenceInYears(today, startOfYear(zoned_start_date))
        intervals = date_diff / schedule.frequency_number

        current_month = addYears(
          zoned_start_date,
          Math.floor(intervals) * schedule.frequency_number
        )

        switch (schedule.frequency_on) {
          case 'day-of-month':
            _current_month = setDate(current_month, zoned_start_date.getDate())
            if (current_month.getMonth() == _current_month.getMonth()) {
              if (_current_month.getTime() > today.getTime()) {
                return _current_month
              }
            }

            next_month = addYears(
              zoned_start_date,
              (Math.ceil(intervals) == intervals ? intervals + 1 : Math.ceil(intervals)) *
                schedule.frequency_number
            )
            _current_month = setDate(next_month, zoned_start_date.getDate())
            return next_month.getMonth() == _current_month.getMonth() ? _current_month : null
          case 'day-of-week':
            start_date_day_of_week = format(zoned_start_date, 'c')

            _current_month = getDateWithDayOrder(
              current_month,
              getOrderOfDay(zoned_start_date),
              start_date_day_of_week
            )

            if (current_month.getMonth() == _current_month.getMonth()) {
              if (_current_month.getTime() > today.getTime()) {
                return _current_month
              }
            }

            next_month = addYears(
              zoned_start_date,
              (Math.ceil(intervals) == intervals ? intervals + 1 : Math.ceil(intervals)) *
                schedule.frequency_number
            )
            return getDateWithDayOrder(
              next_month,
              getOrderOfDay(zoned_start_date),
              start_date_day_of_week
            )
        }
        break
    }
  } catch (err) {
    //
  }
}

function getOrderOfDay(date) {
  var start_of_month = startOfMonth(date)
  var day_of_week = format(date, 'c')
  var order = 0

  while (date.getTime() >= start_of_month.getTime()) {
    if (format(start_of_month, 'c') == day_of_week) {
      order++
    }

    start_of_month = addDays(start_of_month, 1)
  }

  return order
}

function getDateWithDayOrder(date, order, day_of_week) {
  var orderOfDay = order

  var _date = subDays(startOfMonth(date), 1)

  while (orderOfDay > 0 && date.getMonth() >= _date.getMonth()) {
    _date = addDays(_date, 1)
    if (day_of_week == format(_date, 'c')) {
      orderOfDay--
    }
  }

  if (_date.getMonth() == date.getMonth()) {
    return _date
  } else {
    return getDateWithDayOrder(addMonths(date, 1), order, day_of_week)
  }
}
