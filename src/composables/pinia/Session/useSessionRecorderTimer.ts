// stores
import { timerStore } from '@/stores/timer'

// enums
import TimerType from '@/enum/modules/timer/TimerType'
import TimerStatus from '@/enum/modules/timer/TimerStatus'

export default function useSessionRecorderTimer() {
  // functions
  function getTimer(session_id: number) {
    return timerStore().entries.find(
      (i) => i.timerable_id === session_id && i.timerable_type === 'session-recorder'
    )
  }
  function fetchTimer(session_id: number) {
    return timerStore().get({
      params: {
        timerable_id: session_id,
        timerable_type: 'session-recorder',
        type: TimerType.Stopwatch
      },
      use_fetch_history: true
    })
  }
  function startTimer(session_id: number) {
    const form = new Form({
      timerable_id: session_id,
      timerable_type: 'session-recorder',
      type: TimerType.Stopwatch,
      status: TimerStatus.InProgress,
      start_timestamp: new Date().getTime()
    })

    return timerStore().post(form)
  }

  return {
    startTimer,
    fetchTimer,
    getTimer
  }
}
