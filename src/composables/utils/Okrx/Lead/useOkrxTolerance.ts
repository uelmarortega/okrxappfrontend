// composables
import type { Okrx } from '@/types/Okrx/Okrx'

export default function useOkrxTolerance() {
  function getTolerance(okrx: Okrx, current_value: number, target_value: number) {
    let tolerance = 0
    let target_diff

    switch (okrx.frequency) {
      case 'daily':
        if (okrx.enable_lower_upper_limits) {
          tolerance = getLowerUpperLimitTolerance(okrx, current_value)
        } else {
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
        }
        break
      default:
        target_diff = target_value - current_value
        tolerance = (target_diff / target_value) * 100
        break
    }

    return tolerance
  }

  function getLowerUpperLimitTolerance(okrx: Okrx, current_value: number) {
    let tolerance = 0

    if (current_value < okrx.lower_limit) {
      tolerance = (current_value / okrx.lower_limit) * 100
      tolerance = (tolerance - 100) * -1
    } else if (current_value <= okrx.upper_limit) {
      tolerance = 0
    } else {
      tolerance = (current_value / okrx.upper_limit) * 100
      tolerance = tolerance - 100
    }

    return tolerance
  }

  function getCumulativeTolerance(current_value: number, target_value: number) {
    const target_diff = target_value - current_value
    return (target_diff / target_value) * 100
  }

  function getToleranceClasses(
    okrx: Okrx,
    tolerance: number,
    disregard_frequency: boolean = false
  ) {
    let bg_class, color

    if (disregard_frequency) {
      if (tolerance <= okrx.warning_tolerance_from) {
        bg_class = 'bg-success'
        color = '#34d188'
      } else if (
        tolerance >= okrx.warning_tolerance_from &&
        tolerance <= okrx.warning_tolerance_to
      ) {
        bg_class = 'bg-warning'
        color = '#ffa953'
      } else {
        bg_class = 'bg-danger'
        color = '#ff4e66'
      }
    } else {
      switch (okrx.frequency) {
        case 'daily':
          if (tolerance <= okrx.warning_tolerance_from) {
            if (okrx.operator == '<' || okrx.operator == '>') {
              bg_class = tolerance < okrx.warning_tolerance_from ? 'bg-success' : 'bg-warning'
              color = tolerance < okrx.warning_tolerance_from ? '#34d188' : '#ffa953'
            } else {
              bg_class = 'bg-success'
              color = '#34d188'
            }
          } else if (
            tolerance >= okrx.warning_tolerance_from &&
            tolerance <= okrx.warning_tolerance_to
          ) {
            bg_class = 'bg-warning'
            color = '#ffa953'
          } else {
            bg_class = 'bg-danger'
            color = '#ff4e66'
          }
          break
        default:
          if (tolerance <= okrx.warning_tolerance_from) {
            bg_class = 'bg-success'
            color = '#34d188'
          } else if (
            tolerance >= okrx.warning_tolerance_from &&
            tolerance <= okrx.warning_tolerance_to
          ) {
            bg_class = 'bg-warning'
            color = '#ffa953'
          } else {
            bg_class = 'bg-danger'
            color = '#ff4e66'
          }
          break
      }
    }

    return {
      bg_class,
      color
    }
  }

  return {
    getTolerance,
    getToleranceClasses,
    getCumulativeTolerance
  }
}
