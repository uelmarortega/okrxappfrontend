// composables
import { format, parseISO } from 'date-fns'
import useOkrxMeasurementType from '../useOkrxMeasurementType'
import Frequency from '@/enum/modules/okrx/Frequency'

export default function useFullNamePreview() {
  function getFullNamePreview(okrx: any) {
    if (okrx.measure && okrx.action && okrx.target_value && okrx.quality && okrx.end_date) {
      let quantity = useOkrxMeasurementType().getValueWithMeasurementTypeStr(
        okrx.measurement_type,
        okrx.target_value
      )

      if (okrx.operator != '=' && okrx.frequency == Frequency.Daily) {
        quantity = okrx.operator + '' + quantity
      }

      return `<span style="text-transform: capitalize">${
        okrx.action
      }</span> ${quantity} <span style="text-transform: capitalize">${okrx.measure}</span>, using ${
        okrx.quality
      }, ${getFrequencyLabel(okrx.frequency) || 'by '+format(parseISO(okrx.end_date), 'MMMM d, yyyy')}.`
    }
  }

  function getFrequencyLabel(frequency: string) {
    switch (frequency) {
      case 'daily':
        return 'per day'
      case 'weekly':
        return 'per week'
      case 'fortnightly':
        return 'per fortnight'
      case 'monthly':
        return 'per month'
    }
  }

  return {
    getFullNamePreview
  }
}
