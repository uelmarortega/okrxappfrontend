<template>
  <div :class="(isSelected ? 'border-primary ' : '') + toleranceClasses" class="h-[10px] border rounded cursor-pointer"
    v-tippy="{ content: okrxWaypoint.name, placement: 'bottom' }">
    <div class="hidden">{{ waypointTrend }} -- {{ okrx.warning_tolerance_from }}</div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'

// types
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import type { Okrx } from '@/types/Okrx/Okrx'

// composables
import useOkrxTolerance from '@/composables/utils/Okrx/Lead/useOkrxTolerance'
import { okrxTrendStore } from '@/stores/okrx/okrx_trend'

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
const okrxTrend = computed(() => okrxTrendStore().entries.find(i => i.okrx_id === props.okrx.okrx_id))
const waypointTrend = computed(() => okrxTrend.value?.trends.find(i => i.okrx_waypoint_id === props.okrxWaypoint.okrx_waypoint_id))
const toleranceClasses = computed(() =>
  waypointTrend.value?.tolerance != null
    ? useOkrxTolerance().getToleranceClasses(props.okrx, waypointTrend.value?.tolerance || 0).bg_class
    : ''
)
</script>
