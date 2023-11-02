// npm dependencies
import type { Channel } from 'laravel-echo'

export default function useSessionAttendanceTimer(crud: any) {
  // functions
  /**
   * Listen to Broadcast Channel
   */
  const listenToSessionAttendanceTimer = (channel: Channel) => {
    channel
      .listen('.timer.created', (e: { model: any }) => {
        crud.insert(e.model)
      })
      .listen('.timer.updated', (e: { model: any }) => {
        crud.insert(e.model)
      })
  }

  return {
    listenToSessionAttendanceTimer,
  }
}
