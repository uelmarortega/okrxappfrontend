// npm dependencies
import { differenceInDays, differenceInMonths, differenceInWeeks, differenceInYears, endOfDay, format, getWeekOfMonth, parseISO, startOfDay, startOfMonth, startOfWeek, startOfYear } from 'date-fns'
import { utcToZonedTime, zonedTimeToUtc } from 'date-fns-tz'

// enums
import SessionStatus from '@/enum/modules/session/SessionStatus'

// stores
import { scheduleUserStore } from '@/stores/schedule/schedule_user'

// types
import type { Schedule } from '@/types/Schedule/Schedule'

// composables
import useSession from '../Session/useSession'

export default function useSchedule() {
  function formatTime(schedule: Schedule, time: string) {
    const date = zonedTimeToUtc(
      parseISO(format(new Date(), 'yyyy-MM-dd ') + time),
      schedule.timezone
    )
    return format(date, 'h:mm	a')
  }

  function checkIfScheduleInDate(schedule: Schedule, date: Date) {
    try {
      const zoned_start_date = utcToZonedTime(parseISO(schedule.start_date), schedule.timezone)
      const start_of_day = startOfDay(date)
      const end_of_day = endOfDay(date)

      if (!schedule.is_recurring) {
        const zoned_start_datetime = utcToZonedTime(
          parseISO(schedule.start_date + ' ' + schedule.start_time),
          schedule.timezone
        )
        const zoned_end_datetime = utcToZonedTime(
          parseISO(schedule.end_date + ' ' + schedule.end_time),
          schedule.timezone
        )

        if (
          zoned_start_datetime.getTime() >= start_of_day.getTime() &&
          zoned_start_datetime.getTime() <= end_of_day.getTime()
        ) {
          return true
        } else if (
          start_of_day.getTime() >= zoned_start_datetime.getTime() &&
          start_of_day.getTime() <= zoned_end_datetime.getTime()
        ) {
          return true
        } else {
          return false
        }
      }

      let zoned_is_recurring_until_date
      if (schedule.is_recurring_until) {
        zoned_is_recurring_until_date = utcToZonedTime(
          parseISO(schedule.is_recurring_until),
          schedule.timezone
        )
      }

      if (zoned_start_date.getTime() < start_of_day.getTime()) {
        if (
          zoned_is_recurring_until_date &&
          zoned_is_recurring_until_date.getTime() < start_of_day.getTime()
        ) {
          return false
        }
      }

      if (zoned_start_date.getTime() > start_of_day.getTime()) {
        if (zoned_start_date.getTime() > end_of_day.getTime()) {
          return false
        }
      }
      let date_diff
      let intervals
      let day_of_week:any
      let start_date_week_of_month
      let start_date_day_of_week
      let week_of_month
      switch (schedule.frequency) {
        case 'day':
          if (schedule.frequency_number > 1) {
            date_diff = differenceInDays(date, zoned_start_date)

            intervals = date_diff / schedule.frequency_number

            if (Math.floor(intervals) != intervals) {
              return false
            }
          }
          break
        case 'week':
          if (schedule.frequency_number > 1) {
            date_diff = differenceInWeeks(startOfWeek(date), startOfWeek(zoned_start_date))

            intervals = date_diff / schedule.frequency_number

            if (Math.floor(intervals) != intervals) {
              return false
            }
          }

          day_of_week = format(date, 'cccc')
          if (schedule.frequency_days.find((i) => i.name == day_of_week) == null) {
            return false
          }
          break
        case 'month':
          if (schedule.frequency_number > 1) {
            date_diff = differenceInMonths(startOfMonth(date), startOfMonth(zoned_start_date))

            intervals = date_diff / schedule.frequency_number

            if (Math.floor(intervals) != intervals) {
              return false
            }
          }

          switch (schedule.frequency_on) {
            case 'day-of-month':
              if (zoned_start_date.getDate() != date.getDate()) {
                return false
              }
              break
            case 'day-of-week':
              start_date_week_of_month = Math.floor((zoned_start_date.getDate() - 1) / 7) + 1
              start_date_day_of_week = format(zoned_start_date, 'cccc')
              week_of_month = Math.floor((date.getDate() - 1) / 7) + 1
              day_of_week = format(date, 'cccc')
              if (
                start_date_week_of_month != week_of_month ||
                start_date_day_of_week != day_of_week
              ) {
                return false
              }
              break
          }
          break
        case 'year':
          if (schedule.frequency_number > 1) {
            date_diff = differenceInYears(startOfYear(date), startOfYear(zoned_start_date))

            intervals = date_diff / schedule.frequency_number

            if (Math.floor(intervals) != intervals) {
              return false
            }
          }

          if (zoned_start_date.getMonth() != date.getMonth()) {
            return false
          }

          switch (schedule.frequency_on) {
            case 'day-of-month':
              if (zoned_start_date.getDate() != date.getDate()) {
                return false
              }
              break
            case 'day-of-week':
              start_date_week_of_month = getWeekOfMonth(zoned_start_date)
              start_date_day_of_week = format(zoned_start_date, 'cccc')
              week_of_month = getWeekOfMonth(date)
              day_of_week = format(date, 'cccc')
              if (
                start_date_week_of_month != week_of_month ||
                start_date_day_of_week != day_of_week
              ) {
                return false
              }
              break
          }
          break
      }

      return true
    } catch (err) {
      //
    }
  }

  function checkIfUserIsParticipant(schedule: Schedule, user_id: number) {
    return scheduleUserStore().entries.find(i => i.schedule_id === schedule.schedule_id && i.user_id === user_id) != null
  }

  function getColors(schedule: Schedule, date: string) {
    const is_schedule_in_progress = useSession().getSessionByDate(schedule.scheduleable_id, schedule.scheduleable_type, date)?.status === SessionStatus.InProgress

    switch (schedule.scheduleable_type) {
      case 'huddle':
        return {
          border: '1px solid #4D11F6',
          background: !is_schedule_in_progress ? '#4d11f62e' : '#4D11F6',
          color: !is_schedule_in_progress ? '#4D11F6' : 'white'
        }
      case 'one_on_one':
        return {
          border: '1px solid #C252F6',
          background: !is_schedule_in_progress ? '#c252f642' : '#C252F6',
          color: !is_schedule_in_progress ? '#C252F6' : 'white'
        }
      case 'retrospective':
        return {
          border: '1px solid #FF8A3C',
          background: !is_schedule_in_progress ? '#FF8A3C42' : '#FF8A3C',
          color: !is_schedule_in_progress ? '#FF8A3C' : 'white'
        }
      case 'win_win_report':
        return {
          border: '1px solid #34D188',
          background: !is_schedule_in_progress ? '#34D18842' : '#34D188',
          color: !is_schedule_in_progress ? '#34D188' : 'white'
        }
      case 'report_out':
        return {
          border: '1px solid #ff4e66',
          background: '#fe4e6647',
          color: '#ff4e66'
        }
      default:
        return {}
    }
  }

  return {
    formatTime,
    checkIfScheduleInDate,
    checkIfUserIsParticipant,
    getColors
  }
}
