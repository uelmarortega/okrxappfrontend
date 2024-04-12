// composables
import { format, parseISO } from 'date-fns'
import useOkrxMeasurementType from '../useOkrxMeasurementType'
import OkrxType from '@/enum/modules/okrx/OkrxType'
import ScoreboardType from '@/enum/modules/okrx/ScoreboardType'
import Frequency from '@/enum/modules/okrx/Frequency'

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

      let preview = `<span style="text-transform: capitalize">${okrx.action}</span>`

      if (okrx.type === OkrxType.Xfactor) {
        preview += ` ${useOkrxMeasurementType().getValueWithMeasurementTypeStr(
          okrx.measurement_type,
          okrx.target_value
        )} `
      }

      preview += ` <span style="text-transform: capitalize">${okrx.measure}</span>`

      if (okrx.type === OkrxType.Okr) {
        if (okrx.start_value) {
          preview += `from ${useOkrxMeasurementType().getValueWithMeasurementTypeStr(
            measurement_type,
            okrx.start_value
          )} `
        }
        
        preview += ` to ${useOkrxMeasurementType().getValueWithMeasurementTypeStr(
          measurement_type,
          okrx.target_value
        )}`
      }

      if (okrx.type === OkrxType.Xfactor) {
        preview += `<span>, ${okrx.quality}, </span>`
      }

      if (okrx.scoreboard_type === ScoreboardType.Lag) {
        preview += ` by ${end_date}`
      } else {
        preview += `per ${frequency(okrx.frequency)}`
      }

      return preview
    }
  }

  function frequency(frequency: Frequency) {
    switch (frequency) {
      case Frequency.Daily:
        return 'day'
      case Frequency.Weekly:
        return 'week'
      case Frequency.Fortnightly:
        return 'fortnight'
      case Frequency.Monthly:
        return 'month'      
    }
  }

  return {
    getFullNamePreview
  }
}
