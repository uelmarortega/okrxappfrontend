<template>
  <div
    :class="(isSelected ? 'border-primary ' : '') + toleranceClasses"
    class="h-[10px] border rounded cursor-pointer"
    v-tippy="{ content: okrxWaypoint.name, placement: 'bottom' }"
  >
    <div class="hidden">{{ tolerance }} -- {{ okrx.warning_tolerance_from }}</div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'

// types
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import type { Okrx } from '@/types/Okrx/Okrx'

// composables
import useOkrxEntry from '@/composables/utils/Okrx/Lead/useOkrxEntry'
import useOkrxTolerance from '@/composables/utils/Okrx/Lead/useOkrxTolerance'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'
import { parseISO, startOfDay } from 'date-fns'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  okrxWaypoint: {
    type: Object as PropType<OkrxWaypoint>,
    required: true
  },
  selectedWaypoint: {
    type: Object as PropType<OkrxWaypoint>,
    required: true
  }
})

// computed
const isSelected = computed(() => {
  return props.okrxWaypoint.okrx_waypoint_id === props.selectedWaypoint.okrx_waypoint_id
})
const okrxEntries = computed<OkrxEntry[]>(() =>
  useOkrxEntry().getOkrxEntriesWithinWaypoint(props.okrxWaypoint)
)
const tolerance = computed(() => {
  const current_date = startOfDay(new Date())
  let _tolerance = 0
  switch (props.okrx.frequency) {
    case 'daily':
      var total_days = 0
      props.okrxWaypoint.daily_targets?.forEach((dailyTarget) => {
        const entry = okrxEntries.value.find((okrxEntry) => {
          return okrxEntry.date === dailyTarget.date
        })
        if (dailyTarget.value) {
          _tolerance += useOkrxTolerance().getTolerance(
            props.okrx,
            entry?.value || 0,
            dailyTarget.value
          )
          total_days++
        }
      })

      if (current_date.getTime() < parseISO(props.okrxWaypoint.date_to || '').getTime()) {
        return null
      } else if (total_days > 0) {
        return _tolerance / total_days
      }
      break
    default:
      var total_progress = okrxEntries.value.reduce(
        (total, okrxEntry) => total + okrxEntry.value,
        0
      )
      _tolerance = useOkrxTolerance().getTolerance(
        props.okrx,
        total_progress,
        props.okrxWaypoint.value
      )

      if (current_date.getTime() < parseISO(props.okrxWaypoint.date_to || '').getTime()) {
        return null
      } else {
        return _tolerance
      }
  }

  return undefined
})
const toleranceClasses = computed(() =>
  tolerance.value !== null
    ? useOkrxTolerance().getToleranceClasses(props.okrx, tolerance.value || 0, true).bg_class
    : ''
)
</script>
