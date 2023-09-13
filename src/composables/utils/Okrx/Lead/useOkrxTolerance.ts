// composables
import type { Okrx } from '@/types/Okrx/Okrx'
import useFloat from '../../useFloat'

export default function useOkrxTolerance() {
  function getDailyFrequencyTolerance(okrx: Okrx, current_value: number, target_value: number) {
    let tolerance = 0

    switch (okrx.frequency) {
      case 'daily':
        switch (okrx.operator) {
          case '=':
          case '>':
          case '≥':
            tolerance = ((target_value - current_value) / target_value) * 100
            if (target_value < 0) {
              tolerance = tolerance * -1
            }
            break
          case '<':
          case '≤':
            tolerance = ((target_value - current_value) / target_value) * 100
            if (target_value >= 0) {
              tolerance = tolerance * -1
            }
            break
        }
        break
      case 'fortnightly':
        var target_diff = target_value - current_value
        tolerance = (target_diff / target_value) * 100
        break
    }

    return tolerance
  }

  function getCumulativeTolerance(current_value: number, target_value: number) {
    var target_diff = target_value - current_value
    return (target_diff / target_value) * 100
  }

  function getToleranceClasses(
    okrx: Okrx,
    tolerance: number,
    disregard_frequency: boolean = false
  ) {
    if (disregard_frequency) {
      if (tolerance <= useFloat().customParseFloat(okrx.warning_tolerance_from)) {
        return 'bg-success'
      } else if (
        tolerance >= okrx.warning_tolerance_from &&
        tolerance <= okrx.warning_tolerance_to
      ) {
        return 'bg-warning'
      } else {
        return 'bg-danger'
      }
    } else {
      switch (okrx.frequency) {
        case 'daily':
          if (tolerance <= okrx.warning_tolerance_from) {
            if (okrx.operator == '<' || okrx.operator == '>') {
              return tolerance < okrx.warning_tolerance_from ? 'bg-success' : 'bg-warning'
            } else {
              return 'bg-success'
            }
          } else if (
            tolerance >= okrx.warning_tolerance_from &&
            tolerance <= okrx.warning_tolerance_to
          ) {
            return 'bg-warning'
          } else {
            return 'bg-danger'
          }
        case 'fortnightly':
          if (tolerance <= useFloat().customParseFloat(okrx.warning_tolerance_from)) {
            return 'bg-success'
          } else if (
            tolerance >= okrx.warning_tolerance_from &&
            tolerance <= okrx.warning_tolerance_to
          ) {
            return 'bg-warning'
          } else {
            return 'bg-danger'
          }
      }
    }
  }

  return {
    getDailyFrequencyTolerance,
    getToleranceClasses,
    getCumulativeTolerance
  }
}
