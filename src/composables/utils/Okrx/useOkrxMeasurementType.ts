// composables
import useFloat from '../useFloat'

export default function useOkrxMeasurementType() {
  function getMeasurementTypeAlias(measurement_type: string) {
    if (measurement_type == 'percent') {
      return '%'
    } else if (measurement_type == 'amount') {
      return '$'
    }
    return ''
  }

  function getValueWithMeasurementTypeStr(measurement_type: string, value: number) {
    if (measurement_type == 'percent') {
      return useFloat().placeCommas(value) + '%'
    } else {
      return getMeasurementTypeAlias(measurement_type) + useFloat().placeCommas(value)
    }
  }

  return {
    getMeasurementTypeAlias,
    getValueWithMeasurementTypeStr
  }
}
