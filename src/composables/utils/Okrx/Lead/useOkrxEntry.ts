// composables
import { okrxEntryStore } from '@/stores/okrx/okrx_entry'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import { isWithinInterval, parseISO } from 'date-fns'

export default function useOkrxEntry() {
  function getOkrxEntriesWithinWaypoint(okrx_waypoint: OkrxWaypoint) {
    return okrxEntryStore().entries.filter((entry: OkrxEntry) => {
      return (
        entry.okrx_id == okrx_waypoint.okrx_id &&
        isWithinInterval(parseISO(entry.date), {
          start: parseISO(okrx_waypoint.date),
          end: parseISO(okrx_waypoint.date_to || '')
        })
      )
    })
  }

  return {
    getOkrxEntriesWithinWaypoint
  }
}
