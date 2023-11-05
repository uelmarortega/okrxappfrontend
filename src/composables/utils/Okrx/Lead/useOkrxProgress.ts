// composables
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'

export default function useOkrxProgress() {
  function getPercentage(current_value: number, target_value: number) {
    const progress_percent = (current_value / target_value) * 100

    return progress_percent >= 100 ? 100 : progress_percent
  }

  function getProgressPercentage(
    okrx: Okrx,
    current_value: number,
    current_waypoint: OkrxWaypoint
  ) {
    const progress_percent = (current_value / current_waypoint.value) * 100

    return progress_percent >= 100 ? 100 : progress_percent
  }

  function getWaypointPercentage(
    okrx: Okrx,
    current_waypoint: OkrxWaypoint,
    current_target_value: number
  ) {
    const progress_percent = (current_target_value / current_waypoint.value) * 100

    return progress_percent >= 100 ? 100 : progress_percent
  }

  return {
    getPercentage,
    getProgressPercentage,
    getWaypointPercentage
  }
}
