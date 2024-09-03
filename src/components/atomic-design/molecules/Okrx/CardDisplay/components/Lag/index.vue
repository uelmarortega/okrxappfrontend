<template>
  <div>
    <div class="relative pb-6" :class="topBackgroundClasses.bg_class">
      <div
        class="absolute progress h-full flex w-[0px] items-end transition-all duration-500 cursor-pointer"
        :class="toleranceClasses.bg_class"
        :style="{ width: progressPercentage + '%' }"
      >
        <!-- progress bar -->
        <div
          @click="editCurrentValue"
          class="z-20 overflow-hidden text-white text-right absolute w-full"
        >
          <span class="px-2 font-bold inline-block" v-tippy="'Current Progress'">{{
            useOkrxMeasurementType().getValueWithMeasurementTypeStr(
              okrx.measurement_type,
              okrx.current_value
            )
          }}</span>
        </div>
        <div @click="editCurrentValue" class="ml-auto relative z-10">
          <span class="px-2 font-bold inline-block" :class="topBackgroundClasses.text_color" tippy="'Current Progress'">{{
            useOkrxMeasurementType().getValueWithMeasurementTypeStr(
              okrx.measurement_type,
              okrx.current_value
            )
          }}</span>
        </div>
      </div>
      <div
        @click="editCurrentValue"
        class="cursor-pointer h-[30px] absolute w-full bottom-[0px]"
      ></div>
      <ProgressInput
        ref="progressInput"
        @blur="isEditing = false"
        v-show="isEditing"
        class="w-full absolute bottom-[1px] z-20"
        :okrx="okrx"
       
      />

      <div class="flex relative p-2 cursor-default">
        <div class="font-semibold" v-tippy="'Start'">
          <!-- start value -->
          {{
            useOkrxMeasurementType().getValueWithMeasurementTypeStr(
              okrx.measurement_type,
              okrx.start_value
            )
          }}
        </div>
        <!-- Full Name Preview  -->
        <div
          @click="$emit('fullNameClicked')"
          class="grow px-3 text-center line-clamp-2 cursor-pointer"
          v-html="useFullNamePreview().getFullNamePreview(okrx)"
        />
        <div class="font-semibold" v-tippy="'Finish'">
          <!-- target value -->
          {{
            useOkrxMeasurementType().getValueWithMeasurementTypeStr(
              okrx.measurement_type,
              okrx.target_value
            )
          }}
        </div>
      </div>
    </div>
    <div class="relative bg-gray-100">
      <div
        v-if="okrx.enable_stretch_target"
        class="bg-purple-500 flex absolute h-full"
        :style="{ width: stretchTargetPercentage + '%' }"
      >
        <!-- stretch target bar -->
        <div class="overflow-hidden text-white text-right absolute w-full">
          <div>
            <span class="px-2 font-bold inline-block" v-tippy="'Stretch Target'">
              {{
                useOkrxMeasurementType().getValueWithMeasurementTypeStr(
                  okrx.measurement_type,
                  currentStretchTargetValue
                )
              }}
            </span>
          </div>
        </div>
        <div class="ml-auto">
          <span class="px-2 font-bold inline-block" v-tippy="'Stretch Target'">
            {{
              useOkrxMeasurementType().getValueWithMeasurementTypeStr(
                okrx.measurement_type,
                currentStretchTargetValue
              )
            }}
          </span>
        </div>
      </div>
      <div class="h-[20px] bg-gray-400 flex relative" :style="{ width: waypointPercentage + '%' }">
        <!-- waypoint bar -->
        <div class="overflow-hidden text-white bg-gray-400 text-right absolute w-full">
          <div>
            <span class="px-2 font-bold inline-block" v-tippy="'Target'">
              {{
                useOkrxMeasurementType().getValueWithMeasurementTypeStr(
                  okrx.measurement_type,
                  currentTargetValue
                )
              }}
            </span>
          </div>
        </div>
        <div class="ml-auto">
          <span class="px-2 font-bold inline-block" v-tippy="'Target'">
            <div class="bg-gray-100">
              {{
                useOkrxMeasurementType().getValueWithMeasurementTypeStr(
                  okrx.measurement_type,
                  currentTargetValue
                )
              }}
            </div>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, nextTick, ref } from 'vue'
import type { PropType } from 'vue'

// composables
import useOkrxWaypoint from '@/composables/utils/Okrx/Lag/useOkrxWaypoint'
import useOkrxTolerance from '@/composables/utils/Okrx/Lag/useOkrxTolerance'
import useOkrxProgress from '@/composables/utils/Okrx/Lag/useOkrxProgress'
import useOkrxMeasurementType from '@/composables/utils/Okrx/useOkrxMeasurementType'
import useFullNamePreview from '@/composables/utils/Okrx/Lag/useFullNamePreview'

// enum
import Status from '@/enum/modules/okrx/Status'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// relative components
import ProgressInput from './components/ProgressInput.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})
// state
const isEditing = ref(false)
const progressInput = ref<typeof ProgressInput>()

// computed
const okrxWaypoints = computed(() => useOkrxWaypoint().getWaypoints(props.okrx))
const toleranceParams = computed(() => {
const current_waypoints = useOkrxWaypoint().getCurrentWaypoints(props.okrx, okrxWaypoints.value)

  return useOkrxTolerance().getToleranceParams(
    props.okrx,
    current_waypoints.current_waypoint,
    current_waypoints.target_waypoint
  )
})
const currentTargetValue = computed(() => {
  return toleranceParams.value.current_target_value
})
const currentStretchTargetValue = computed(() => {
  return toleranceParams.value.current_stretch_target_value
})
const progressPercentage = computed(() => useOkrxProgress().getProgressPercentage(props.okrx))
const waypointPercentage = computed(() =>
  useOkrxProgress().getWaypointPercentage(props.okrx, currentTargetValue.value) || 0
)
const stretchTargetPercentage = computed(() =>
  useOkrxProgress().getStretchTargetProgress(props.okrx, currentStretchTargetValue.value)
)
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

const topBackgroundClasses = computed(() => {
  return useOkrxTolerance().getTopBackgroundClasses(props.okrx)
})
// methods
function editCurrentValue() {
  if(props.okrx.progress_type === 'cumulative' || props.okrx.status === Status.Retired) {
    return;
  }

  isEditing.value = true

  nextTick(() => {
    progressInput.value?.focus()
  })
}

defineExpose({
  editCurrentValue
})
</script>
