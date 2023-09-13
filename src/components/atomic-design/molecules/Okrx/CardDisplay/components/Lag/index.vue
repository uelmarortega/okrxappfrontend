<template>
  <div>
    <div class="relative pb-6">
      <div class="absolute progress h-full flex w-[0px] items-end transition-all duration-500"
        :class="toleranceClasses.bg_class" :style="{ width: progressPercentage + '%' }">
        <!-- progress bar -->
        <div class="overflow-hidden text-white text-right absolute w-full">
          <div class="p-2 font-bold"> {{ useOkrxMeasurementType().getValueWithMeasurementTypeStr(okrx.measurement_type,
            okrx.current_value) }} </div>
        </div>
        <div class="p-2 ml-auto font-bold"> {{
          useOkrxMeasurementType().getValueWithMeasurementTypeStr(okrx.measurement_type, okrx.current_value) }} </div>
      </div>
      <div class="flex relative p-2">
        <div class="font-semibold">
          <!-- start value -->
          {{ useOkrxMeasurementType().getValueWithMeasurementTypeStr(okrx.measurement_type, okrx.start_value) }}
        </div>
        <!-- Full Name Preview  -->
        <div class="grow px-3 text-center" v-html="useFullNamePreview().getFullNamePreview(okrx)">
        </div>
        <div class="font-semibold">
          <!-- target value -->
          {{ useOkrxMeasurementType().getValueWithMeasurementTypeStr(okrx.measurement_type, okrx.target_value) }}
        </div>
      </div>
    </div>
    <div class="relative bg-gray-100">
      <div class="bg-purple-500 flex absolute h-full" :style="{ width: stretchTargetPercentage + '%' }">
        <!-- stretch target bar -->
        <div class="overflow-hidden text-white text-right absolute w-full">
          <div class="px-2"> {{ useOkrxMeasurementType().getValueWithMeasurementTypeStr(okrx.measurement_type,
            currentStretchTargetValue) }} </div>
        </div>
        <div class="px-2 ml-auto"> {{
          useOkrxMeasurementType().getValueWithMeasurementTypeStr(okrx.measurement_type, currentStretchTargetValue) }}
        </div>
      </div>
      <div class="h-[20px] bg-gray-400 flex relative" :style="{ width: waypointPercentage + '%' }">

        <!-- waypoint bar -->
        <div class="overflow-hidden text-white text-right absolute w-full">
          <div class="px-2"> {{ useOkrxMeasurementType().getValueWithMeasurementTypeStr(okrx.measurement_type,
            currentTargetValue) }} </div>
        </div>
        <div class="px-2 ml-auto"> {{
          useOkrxMeasurementType().getValueWithMeasurementTypeStr(okrx.measurement_type, currentTargetValue) }} </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';
import type { PropType } from 'vue'

// composables
import useFloat from '@/composables/utils/useFloat';
import useOkrxWaypoint from '@/composables/utils/Okrx/Lag/useOkrxWaypoint';
import useOkrxTolerance from '@/composables/utils/Okrx/Lag/useOkrxTolerance';
import useOkrxProgress from '@/composables/utils/Okrx/Lag/useOkrxProgress';
import useOkrxMeasurementType from '@/composables/utils/Okrx/useOkrxMeasurementType';

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import useFullNamePreview from '@/composables/utils/Okrx/Lag/useFullNamePreview';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})

// computed
const okrxWaypoints = computed(() => useOkrxWaypoint().getWaypoints(props.okrx))
const toleranceParams = computed(() => {
  const current_waypoints = useOkrxWaypoint().getCurrentWaypoints(props.okrx, okrxWaypoints.value)

  return useOkrxTolerance().getToleranceParams(props.okrx, current_waypoints.current_waypoint, current_waypoints.target_waypoint)
})
const currentTargetValue = computed(() => {
  return useFloat().customParseFloat(toleranceParams.value.start_value + (toleranceParams.value.start_date_to_current_date_diff * toleranceParams.value.daily_increment))
})
const currentStretchTargetValue = computed(() => {
  return useFloat().customParseFloat(toleranceParams.value.stretch_target_from + (toleranceParams.value.start_date_to_current_date_diff * toleranceParams.value.stretch_target_daily_increment))
})
const progressPercentage = computed(() => useOkrxProgress().getProgressPercentage(props.okrx))
const waypointPercentage = computed(() => useOkrxProgress().getWaypointPercentage(props.okrx, currentTargetValue.value))
const stretchTargetPercentage = computed(() => useOkrxProgress().getStretchTargetProgress(props.okrx, currentStretchTargetValue.value))
const tolerance = computed(() => useOkrxTolerance().getTolerance(toleranceParams.value.start_value, props.okrx.current_value, toleranceParams.value.target_value, currentTargetValue.value))
const toleranceClasses = computed(() => useOkrxTolerance().getToleranceClasses(props.okrx, currentStretchTargetValue.value, tolerance.value))
</script>