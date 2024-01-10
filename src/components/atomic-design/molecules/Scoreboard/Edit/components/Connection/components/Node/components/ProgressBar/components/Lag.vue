<template>
<div>
    <div class="absolute bottom-2 right-1 font-bold pr-3" :style="`color:${toleranceClasses.color}`">{{ currentValue }}</div>
    <div
        class="absolute bottom-0 progress flex w-[0px] h-1 items-end transition-all duration-500 cursor-pointer"
        :style="{ width: progressPercentage + '%' }"
        :class="toleranceClasses.bg_class"
      >

    </div>
</div>
</template>
<script setup lang="ts">
//npm
import { type PropType, computed} from 'vue';

//composables
import useOkrxProgress from '@/composables/utils/Okrx/Lag/useOkrxProgress'
import useOkrxTolerance from '@/composables/utils/Okrx/Lag/useOkrxTolerance'
import useOkrxWaypoint from '@/composables/utils/Okrx/Lag/useOkrxWaypoint'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  currentValue:{
    type:String,
    required:true
  }

})
const okrxWaypoints = computed(() => useOkrxWaypoint().getWaypoints(props.okrx))
const toleranceParams = computed(() => {
  const current_waypoints = useOkrxWaypoint().getCurrentWaypoints(props.okrx, okrxWaypoints.value)

  return useOkrxTolerance().getToleranceParams(
    props.okrx,
    current_waypoints.current_waypoint,
    current_waypoints.target_waypoint
  )
})

const progressPercentage = computed(() => useOkrxProgress().getProgressPercentage(props.okrx))
const currentStretchTargetValue = computed(() => {
  return toleranceParams.value.current_stretch_target_value
})

const currentTargetValue = computed(() => {
  return toleranceParams.value.current_target_value
})

const tolerance = computed(() =>
  useOkrxTolerance().getTolerance(
    toleranceParams.value.start_value,
    props.okrx.current_value,
    toleranceParams.value.target_value,
    currentTargetValue.value
  )
)

const toleranceClasses = computed(() =>
  useOkrxTolerance().getToleranceClasses(
    props.okrx,
    props.okrx.current_value,
    currentStretchTargetValue.value,
    tolerance.value
  )
)


</script>