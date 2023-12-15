// types
import TimerStatus from '@/enum/modules/timer/TimerStatus'
import { timerStore } from '@/stores/timer'
import type { Timer } from '@/types/Timer/Timer'
import useTimer from './useTimer'
import TimerType from '@/enum/modules/timer/TimerType'

export default function useStopRunningTimer() {
  // methods
  function stopRunningCountdownTimer(timer: Timer) {
    const runningTimers = useTimer()
      .getRunningTimers()
      .filter((i) => i.timer_id !== timer.timer_id && i.type === TimerType.Countdown)

    runningTimers.map((i) => {
      // stop timer
      timerStore().insert({
        timer_id: i.timer_id,
        time_run_in_milliseconds: useTimer().getTotalTimeRun(i),
        status: TimerStatus.Stopped
      })
    })
  }

  return {
    stopRunningCountdownTimer
  }
}
