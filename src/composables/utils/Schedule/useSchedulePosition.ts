import getZonedTimeToUtc from '@/lib/Schedule/GetZonedTimeToUtc'
import type { Schedule } from '@/types/Schedule/Schedule'

export default function useSchedulePosition() {
  function getSameTimeSchedules(schedule: Schedule, schedules: Schedule[]) {
    let start_time = getZonedTimeToUtc(schedule, schedule.start_time)
    let end_time = getZonedTimeToUtc(schedule, schedule.end_time)

    return schedules
      .filter((item) => {
        const _start_time = getZonedTimeToUtc(item, item.start_time)
        const _end_time = getZonedTimeToUtc(item, item.end_time)

        if (start_time.getTime() >= _start_time.getTime()) {
          if (start_time.getTime() < _end_time.getTime()) {
            return true
          }
        } else if (start_time.getTime() <= _start_time.getTime()) {
          if (end_time.getTime() > _start_time.getTime()) {
            return true
          }
        }
      })
      .map((schedule) => {
        start_time = getZonedTimeToUtc(schedule, schedule.start_time)
        end_time = getZonedTimeToUtc(schedule, schedule.end_time)

        let top = start_time.getHours()
        top += start_time.getMinutes() / 60
        let height = end_time.getHours()
        height += end_time.getMinutes() / 60
        height = (height - top) * 100

        top = start_time.getHours() * 100
        top += (start_time.getMinutes() / 60) * 100

        return {
          ...schedule,
          top,
          height
        }
      })
  }

  function getLeftPosition(schedule: Schedule, schedules: Schedule[], left: number) {
    let match: any
    let match_index: any
    let _left = left || 0

    getSameTimeSchedules(schedule, schedules).map((_schedule: any, _index) => {
      if (!_schedule.left != null) {
        if (_schedule.left == _left) {
          _left = _schedule.left
          match = _schedule
          match_index = _index
        }
      }
    })

    if (match) {
      let width = match.width
      width =
        width /
        (getSameTimeSchedules(schedule, schedules).filter(
          (i: any, _index) =>
            i.left == null &&
            _index >= match_index &&
            getZonedTimeToUtc(i, i.start_time).getTime() >=
              getZonedTimeToUtc(schedule, schedule.start_time).getTime()
        ).length +
          1)

      _left += width

      schedules = schedules.map((i) => {
        if (i.schedule_id == match.schedule_id) {
          return {
            ...i,
            width
          }
        }
        return i
      })
    }

    return {
      schedules: schedules,
      left: _left
    }
  }

  function positionedSchedules(schedules: Schedule[], rowWidth: number) {
    let _schedules = [...schedules]
    schedules.map((schedule) => {
      let same_time_schedules = getSameTimeSchedules(schedule, _schedules)
      let left = 0

      same_time_schedules = same_time_schedules.sort((a, b) => {
        return b.height - a.height
      })

      same_time_schedules = same_time_schedules.sort((a: any, b: any) => {
        const a_schedule = _schedules.find((i) => i.schedule_id == a.schedule_id)
        const b_schedule = _schedules.find((i) => i.schedule_id == b.schedule_id)
        if (a_schedule && b_schedule) {
          const a_start_time = getZonedTimeToUtc(a_schedule, a_schedule.start_time)
          const b_start_time = getZonedTimeToUtc(b_schedule, b_schedule.start_time)

          return a_start_time.getTime() - b_start_time.getTime()
        }
        return 0
      })

      same_time_schedules.map((item, index) => {
        const _item: any = _schedules.find((i) => i.schedule_id == item.schedule_id)

        if (_item.left == null) {
          const result = getLeftPosition(item, _schedules, left)
          left = result.left
          _schedules = result.schedules

          let width = rowWidth - left

          const item_overlapping_schedules = getSameTimeSchedules(item, _schedules)
          let item_index: number
          item_overlapping_schedules.find((i, _index) => {
            if (i.schedule_id == item.schedule_id) {
              item_index = _index
              return true
            }
          })

          const ahead_with_left: any = item_overlapping_schedules.find((i: any) => {
            if (i.left > left) {
              return true
            }
          })

          if (ahead_with_left) {
            width = ahead_with_left.left - left

            width =
              width /
              item_overlapping_schedules.filter(
                (i, _index) =>
                  _index >= item_index &&
                  getZonedTimeToUtc(i, i.start_time).getTime() ==
                    getZonedTimeToUtc(item, item.start_time).getTime()
              ).length
          } else {
            width = width / (same_time_schedules.length - index)
          }

          _schedules = _schedules.map((i) => {
            if (i.schedule_id == item.schedule_id) {
              return {
                ...item,
                left,
                width
              }
            }

            return i
          })

          left += width
        }
      })
    })
    return _schedules
  }

  return {
    getSameTimeSchedules,
    getLeftPosition,
    positionedSchedules
  }
}
