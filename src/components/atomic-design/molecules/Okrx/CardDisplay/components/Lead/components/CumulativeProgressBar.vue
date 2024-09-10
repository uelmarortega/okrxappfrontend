<template>
  <div>
    <div class="relative">
      <div
        :class="toleranceClasses"
        class="flex h-full relative"
        :style="{ width: `${progressPercentage}%` }"
      >
        <!-- Current Progress -->
        <div class="overflow-hidden text-white text-right absolute w-full">
          <div>
            <span class="px-2 font-bold inline-block" v-tippy="'Cumulative Progress'">
              {{
                useOkrxMeasurementType().getValueWithMeasurementTypeStr(
                  okrx.measurement_type,
                  cumulativeProgress
                )
              }}
            </span>
          </div>
        </div>
        <div class="ml-auto">
          <span class="px-2 font-bold inline-block" v-tippy="'Cumulative Progress'">
            {{
              useOkrxMeasurementType().getValueWithMeasurementTypeStr(
                okrx.measurement_type,
                cumulativeProgress
              )
            }}
          </span>
        </div>
      </div>
    </div>
    <div class="relative bg-gray-100">
      <div class="bg-gray-400 flex h-full relative" :style="{ width: `${waypointPercentage}%` }">
        <!-- Waypoint target -->
        <div class="overflow-hidden text-white text-right absolute w-full">
          <div>
            <span class="px-2 font-bold inline-block" v-tippy="'Target'">
              {{
                useOkrxMeasurementType().getValueWithMeasurementTypeStr(
                  okrx.measurement_type,
                  waypointTarget
                )
              }}
            </span>
          </div>
        </div>
        <div class="ml-auto">
          <span class="px-2 font-bold inline-block" v-tippy="'Target'">
            {{
              useOkrxMeasurementType().getValueWithMeasurementTypeStr(
                okrx.measurement_type,
                waypointTarget
              )
            }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'

// composables
import useOkrxCumulative from '@/composables/utils/Okrx/Lead/useOkrxCumulative'
import useOkrxProgress from '@/composables/utils/Okrx/Lead/useOkrxProgress'
import useOkrxTolerance from '@/composables/utils/Okrx/Lead/useOkrxTolerance'
import useOkrxMeasurementType from '@/composables/utils/Okrx/useOkrxMeasurementType'
import type { Trend } from '@/types/Okrx/OkrxTrend'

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
  okrxWaypointTrends: {
    type: Array as PropType<Trend[]>,
    required: true
  }
})

// computed
const cumulativeProgress = computed(() =>
  useOkrxCumulative().getCumulativeProgress(props.okrx, props.okrxEntries)
)
const waypointTarget = computed(() =>
  useOkrxCumulative().getCurrentCumulativeTarget(props.okrx, props.okrxWaypointTrends)
)
const overallCumulativeTarget = computed(() =>
  useOkrxCumulative().getOverallCumulativeTarget(props.okrx, props.okrxWaypointTrends)
)
const toleranceClasses = computed(() => {
  const tolerance = useOkrxTolerance().getTolerance(
    props.okrx,
    cumulativeProgress.value,
    waypointTarget.value
  )

  return useOkrxTolerance().getToleranceClasses(props.okrx, tolerance, true).bg_class
})
const progressPercentage = computed(() => {
  return useOkrxProgress().getPercentage(cumulativeProgress.value, overallCumulativeTarget.value)
})
const waypointPercentage = computed(() => {
  return useOkrxProgress().getPercentage(waypointTarget.value, overallCumulativeTarget.value)
})
</script>
