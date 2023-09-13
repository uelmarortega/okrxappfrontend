<template>
  <div>
    <div class="relative">
      <div :class="toleranceClasses" class="flex h-full relative" :style="{ width: `${progressPercentage}%` }">
        <div class="overflow-hidden text-white text-right absolute w-full">
          <div class="px-2"> {{ useOkrxMeasurementType().getValueWithMeasurementTypeStr(okrx.measurement_type, cumulativeProgress) }} </div>
        </div>
        <div class="px-2 ml-auto"> {{ useOkrxMeasurementType().getValueWithMeasurementTypeStr(okrx.measurement_type, cumulativeProgress) }} </div>
      </div>
    </div>
    <div class="relative bg-gray-100">
      <div class="bg-gray-400 flex h-full relative" :style="{ width: `${waypointPercentage}%` }">
        <div class="overflow-hidden text-white text-right absolute w-full">
          <div class="px-2"> {{ useOkrxMeasurementType().getValueWithMeasurementTypeStr(okrx.measurement_type, waypointTarget) }} </div>
        </div>
        <div class="px-2 ml-auto"> {{ useOkrxMeasurementType().getValueWithMeasurementTypeStr(okrx.measurement_type, waypointTarget) }} </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { Okrx } from '@/types/Okrx/Okrx';
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint';
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry';

// composables
import useOkrxCumulative from '@/composables/utils/Okrx/Lead/useOkrxCumulative';
import useOkrxProgress from '@/composables/utils/Okrx/Lead/useOkrxProgress';
import useOkrxTolerance from '@/composables/utils/Okrx/Lead/useOkrxTolerance';
import useOkrxMeasurementType from '@/composables/utils/Okrx/useOkrxMeasurementType';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  currentWaypoint: {
    type: Object as PropType<OkrxWaypoint>,
    required: true
  },
  okrxEntries: {
    type: Array as PropType<OkrxEntry[]>,
    required: true
  },
  okrxWaypoints: {
    type: Array as PropType<OkrxWaypoint[]>,
    required: true
  },
})

// computed
const cumulativeProgress = computed(() => useOkrxCumulative().getCumulativeProgress(props.okrx, props.okrxEntries))
const waypointTarget = computed(() => useOkrxCumulative().getCurrentCumulativeTarget(props.okrx, props.okrxWaypoints))
const overallCumulativeTarget = computed(() => useOkrxCumulative().getOverallCumulativeTarget(props.okrx, props.okrxWaypoints))
const toleranceClasses = computed(() => {
  const tolerance = useOkrxTolerance().getCumulativeTolerance(cumulativeProgress.value, waypointTarget.value)

  return useOkrxTolerance().getToleranceClasses(props.okrx, tolerance, true)
})
const progressPercentage = computed(() => {
  return useOkrxProgress().getPercentage(cumulativeProgress.value, overallCumulativeTarget.value)
})
const waypointPercentage = computed(() => {
  return useOkrxProgress().getPercentage(waypointTarget.value, overallCumulativeTarget.value)
})
</script>