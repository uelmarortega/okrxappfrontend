// types
import TimerStatus from '@/enum/modules/timer/TimerStatus'
import TimerType from '@/enum/modules/timer/TimerType'
import { timerStore } from '@/stores/timer'
import type { Timer } from '@/types/Timer/Timer'

export default function useTimer() {
  // methods
  function getTotalTimeRun(timer: Timer) {
    let milliseconds = timer.time_run_in_milliseconds || 0

    if (timer.status == TimerStatus.InProgress) {
      const diff = timerStore().dateTime.getTime() - timer.start_timestamp
      milliseconds += diff > 0 ? diff : 0
    }

    return milliseconds
  }

  function getTimeLeft(timer: Timer) {
    let _milliseconds = getTotalTimeRun(timer)

    if (timer.type == TimerType.Countdown) {
      _milliseconds = timer.allocated_time - _milliseconds
    }

    return _milliseconds
  }

  function getTimeRunString(timer: Timer, time_run: number | null = null) {
    // make sure value is always positive
    let _milliseconds = Math.abs(time_run || 0)

    if (time_run === null) {
      // if milliseconds is not provided, get the total time run
      _milliseconds = getTotalTimeRun(timer)
    }

    const hours = Math.floor(_milliseconds / 3600000)
    const minutes = Math.floor((_milliseconds - hours * 3600000) / 60000)
    const seconds = Math.floor((_milliseconds - hours * 3600000 - minutes * 60000) / 1000)

    return `${(time_run || 0) < 0 ? '-' : ''}${(hours > 0 ? placeZeros(hours) + ':' : '')}${placeZeros(
      minutes
    )}:${placeZeros(seconds)}`
  }

  function getTimerClasses(timer: Timer, time_left: number | null = null) {
    const _milliseconds = time_left || 0

    const progress = (_milliseconds / timer.allocated_time) * 100

    if (_milliseconds < 0) {
      return {
        bg_color: 'bg-danger',
        color: 'text-danger'
      }
    } else if (progress <= 20) {
      return {
        bg_color: 'bg-warning',
        color: 'text-warning'
      }
    } else {
      return {
        bg_color: 'bg-success',
        color: 'text-success'
      }
    }
  }

  function placeZeros(num: number) {
    return ('00' + num).slice(-2)
  }

  function getRunningTimers() {
    return timerStore().entries.filter(i => i.status === TimerStatus.InProgress)
  }

  function getTimerProgressPercentage(timer: Timer) {
    const _milliseconds = getTotalTimeRun(timer)

    return (_milliseconds / timer.allocated_time) * 100
  }

  function getTimeStringFromMilliseconds(milliseconds: number) {
    const hours = Math.floor(milliseconds / 3600000)
    const minutes = Math.floor((milliseconds - hours * 3600000) / 60000)
    const seconds = Math.floor((milliseconds - hours * 3600000 - minutes * 60000) / 1000)

    return `${(hours > 0 ? placeZeros(hours) + ':' : '')}${placeZeros(
      minutes
    )}:${placeZeros(seconds)}`
  }

  return {
    getTotalTimeRun,
    getTimeRunString,
    getTimerClasses,
    getTimeLeft,
    getRunningTimers,
    getTimerProgressPercentage,
    getTimeStringFromMilliseconds,
  }
}
