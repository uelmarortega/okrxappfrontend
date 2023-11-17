// composables
import { format, parseISO } from 'date-fns'
import useOkrxMeasurementType from '../useOkrxMeasurementType'

export default function useFullNamePreview() {
  function getFullNamePreview(okrx: any) {
    if (okrx.measure && okrx.action && okrx.target_value && okrx.end_date) {
      let measurement_type = ''
      switch (okrx.measurement_type) {
        case 'percent':
          measurement_type = '%'
          break
        case 'amount':
          measurement_type = '$'
      }

      const end_date = format(parseISO(okrx.end_date), 'MMMM d, yyyy')

      let preview = `<span style="text-transform: capitalize">${okrx.action}</span> <span style="text-transform: capitalize">${okrx.measure}</span> `

      if (okrx.start_value) {
        preview += `from ${useOkrxMeasurementType().getValueWithMeasurementTypeStr(
          measurement_type,
          okrx.start_value
        )} `
      }

      preview += `to ${useOkrxMeasurementType().getValueWithMeasurementTypeStr(
        measurement_type,
        okrx.target_value
      )} by ${end_date}`

      return preview
    }
  }

  return {
    getFullNamePreview
  }
}
