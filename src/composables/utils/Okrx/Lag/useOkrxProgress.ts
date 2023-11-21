// composables
import type { Okrx } from '@/types/Okrx/Okrx'

export default function useOkrxProgress() {
  function getProgressPercentage(okrx: Okrx) {
    const progress_percent = ((okrx.current_value - okrx.start_value) / (okrx.target_value - okrx.start_value)) * 100
    console.log(okrx.current_value, okrx, progress_percent >= 100 ? 100 : progress_percent)
    return progress_percent >= 100 ? 100 : (progress_percent < 0 ? 0 : progress_percent)
  }

  function getWaypointPercentage(okrx: Okrx, current_target_value: number) {
    const progress_percent =
      ((current_target_value - okrx.start_value) / (okrx.target_value - okrx.start_value)) * 100

    return progress_percent >= 100 ? 100 : progress_percent
  }

  function getStretchTargetProgress(okrx: Okrx, current_stretch_target: number) {
    const progress_percent =
      ((current_stretch_target - okrx.start_value) / (okrx.target_value - okrx.start_value)) * 100

    return progress_percent >= 100 ? 100 : progress_percent
  }

  return {
    getProgressPercentage,
    getWaypointPercentage,
    getStretchTargetProgress
  }
}
