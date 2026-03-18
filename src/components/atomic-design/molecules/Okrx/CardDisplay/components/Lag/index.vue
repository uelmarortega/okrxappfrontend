<template>
  <div>
    <div class="relative pb-6 dark:bg-black-600" :class="topBackgroundClasses.bg_class">
      <div class="absolute progress h-full flex w-[0px] items-end transition-all duration-500 cursor-pointer"
        :class="toleranceClasses.bg_class" :style="{ width: progressPercentage + '%' }">
        <!-- progress bar -->
        <div @click="editCurrentValue" class="z-20 overflow-hidden text-white text-right absolute w-full">
          <span class="px-2 font-bold inline-block" v-tippy="'Current Progress'">{{
            useOkrxMeasurementType().getValueWithMeasurementTypeStr(
              okrx.measurement_type,
              okrx.current_value
            )
          }}</span>
        </div>
        <div @click="editCurrentValue" class="ml-auto relative z-10">
          <span class="px-2 font-bold inline-block" :class="topBackgroundClasses.text_color"
            tippy="'Current Progress'">{{
              useOkrxMeasurementType().getValueWithMeasurementTypeStr(
                okrx.measurement_type,
                okrx.current_value
              )
            }}</span>
        </div>
      </div>
      <div @click="editCurrentValue" class="cursor-pointer h-[30px] absolute w-full bottom-[0px]"></div>
      <ProgressInput ref="progressInput" @blur="isEditing = false" v-show="isEditing"
        class="w-full absolute bottom-[1px] z-20" :okrx="okrx" />

      <div class="flex relative p-2 cursor-default">
        <div class="font-semibold" :class="{ 'dark:text-white': !topBackgroundClasses.bg_class }" v-tippy="'Start'">
          <!-- start value -->
          {{
            useOkrxMeasurementType().getValueWithMeasurementTypeStr(
              okrx.measurement_type,
              okrx.start_value
            )
          }}
        </div>
        <!-- Full Name Preview  -->
        <div @click="$emit('fullNameClicked')" class="grow px-3 text-center line-clamp-2 cursor-pointer"
          :class="{ 'dark:text-white': !topBackgroundClasses.bg_class }"
          v-html="useFullNamePreview().getFullNamePreview(okrx)" />
        <div class="font-semibold" :class="{ 'dark:text-white': !topBackgroundClasses.bg_class }" v-tippy="'Finish'">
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
    <!-- Target value suggestion: show when current is 50%+ above target (once per okrx) -->
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="showTargetValueSuggestion && !isSuggestionDismissed"
        class="flex items-center justify-between gap-2 px-2 py-1.5 text-xs bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-b border-blue-100 dark:border-blue-800/50"
      >
        <span>Current value exceeds target by 50%+. Consider editing the target to a higher value.</span>
        <button
          type="button"
          class="opacity-70 hover:opacity-100 focus:outline-none shrink-0"
          aria-label="Dismiss"
          @click="handleDismissSuggestion"
        >
          <Fa :icon="['fal', 'times']" />
        </button>
      </div>
    </Transition>
    <div class="relative bg-gray-100 dark:bg-black-800/50">
      <div v-if="okrx.enable_stretch_target" class="bg-purple-500 flex absolute h-full"
        :style="{ width: stretchTargetPercentage + '%' }">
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
            <span class="px-2 font-bold inline-block dark:text-white" v-tippy="'Target'">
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
          <span class="px-2 font-bold inline-block dark:text-white" v-tippy="'Target'">
            <div class="bg-gray-100 dark:bg-transparent">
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
import useOkrxTolerance from '@/composables/utils/Okrx/Lag/useOkrxTolerance'
import useOkrxProgress from '@/composables/utils/Okrx/Lag/useOkrxProgress'
import useOkrxMeasurementType from '@/composables/utils/Okrx/useOkrxMeasurementType'
import useFullNamePreview from '@/composables/utils/Okrx/Lag/useFullNamePreview'
import useOkrxTargetSuggestion from '@/composables/utils/Okrx/useOkrxTargetSuggestion'

// enum
import Status from '@/enum/modules/okrx/Status'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { Trend } from '@/types/Okrx/OkrxTrend'

// relative components
import ProgressInput from './components/ProgressInput.vue'
import { okrxIntegrationStore } from '@/stores/okrx/okrx_integration'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  okrxTrend: {
    type: Object as PropType<Trend>,
    required: true
  },
})
// state
const isEditing = ref(false)
const progressInput = ref<typeof ProgressInput>()
const isSuggestionDismissed = ref(false)

// computed
const currentTargetValue = computed(() => {
  return props.okrxTrend?.current_target_value || 0
})
const currentStretchTargetValue = computed(() => {
  return props.okrxTrend?.current_stretch_target_value || 0
})
const progressPercentage = computed(() => useOkrxProgress().getProgressPercentage(props.okrx))
const waypointPercentage = computed(() =>
  useOkrxProgress().getWaypointPercentage(props.okrx, currentTargetValue.value) || 0
)
const stretchTargetPercentage = computed(() =>
  useOkrxProgress().getStretchTargetProgress(props.okrx, currentStretchTargetValue.value)
)
const tolerance = computed(() => props.okrxTrend?.tolerance || 0)
const toleranceClasses = computed(() =>
  useOkrxTolerance().getToleranceClasses(
    props.okrx,
    props.okrx.current_value,
    currentStretchTargetValue.value,
    tolerance.value
  )
)

const topBackgroundClasses = computed(() => {
  return useOkrxTolerance().getTopBackgroundClasses(props.okrx, tolerance.value)
})

const targetSuggestion = useOkrxTargetSuggestion()
const showTargetValueSuggestion = computed(() =>
  targetSuggestion.shouldShowSuggestEditTarget(props.okrx)
)

function handleDismissSuggestion() {
  targetSuggestion.markSuggestionShown(props.okrx.okrx_id)
  isSuggestionDismissed.value = true
}

// methods
function editCurrentValue() {
  if (
    props.okrx.progress_type === 'cumulative' || 
    props.okrx.status === Status.Retired || 
    okrxIntegrationStore().isAlreadyIntegrated(props.okrx.okrx_id)
  ) {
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
