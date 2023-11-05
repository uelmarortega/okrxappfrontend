// composables
import useFloat from '../../useFloat'
export default function useOkrxTargetValue() {
  function getCurrentTargetValue(
    start_date_current_date_diff: number,
    daily_increment: number,
    start_value: number
  ) {
    return useFloat().customParseFloat(start_value + start_date_current_date_diff * daily_increment)
  }

  return {
    getCurrentTargetValue
  }
}
