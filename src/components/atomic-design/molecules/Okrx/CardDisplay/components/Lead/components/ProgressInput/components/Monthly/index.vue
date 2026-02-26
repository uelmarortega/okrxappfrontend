<template>
  <div>
    <div class="relative cursor-pointer" @click="edit">
      <div
        :class="toleranceClasses"
        class="flex h-full relative transition-all duration-500"
        :style="{ width: `${progressPercentage}%` }"
      >
        <div class="overflow-hidden text-white text-right absolute w-full">
          <div class="px-2">
            {{
              useOkrxMeasurementType().getValueWithMeasurementTypeStr(
                okrx.measurement_type,
                currentValue
              )
            }}
          </div>
        </div>
        <div class="px-2 ml-auto dark:text-black-800">
          {{
            useOkrxMeasurementType().getValueWithMeasurementTypeStr(
              okrx.measurement_type,
              currentValue
            )
          }}
        </div>
      </div>
      <ProgressInput
        v-show="isEditing"
        @blur="isEditing = false"
        ref="progressInput"
        class="w-full absolute bottom-[1px]"
        :okrx="okrx"
        :okrxEntries="currentOkrxEntries"
        :currentValue="currentValue"
        :currentWaypoint="currentWaypoint"
      />
    </div>
    <div class="relative bg-gray-100">
      <div class="bg-gray-400 flex h-full relative" :style="{ width: `${waypointPercentage}%` }">
        <div class="overflow-hidden text-white text-right absolute w-full">
          <div class="px-2">
            {{
              useOkrxMeasurementType().getValueWithMeasurementTypeStr(
                okrx.measurement_type,
                currentTargetValue
              )
            }}
          </div>
        </div>
        <div class="px-2 ml-auto dark:text-black-800">
          {{
            useOkrxMeasurementType().getValueWithMeasurementTypeStr(
              okrx.measurement_type,
              currentTargetValue
            )
          }}
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, nextTick } from 'vue'
import { parseISO } from 'date-fns'

// composables
import useOkrxMeasurementType from '@/composables/utils/Okrx/useOkrxMeasurementType'
import useOkrxTolerance from '@/composables/utils/Okrx/Lead/useOkrxTolerance'

// types
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'

// store
import useFloat from '@/composables/utils/useFloat'
import useOkrxTargetValue from '@/composables/utils/Okrx/Lead/useOkrxTargetValue'
import useOkrxProgress from '@/composables/utils/Okrx/Lead/useOkrxProgress'
import { okrxIntegrationStore } from '@/stores/okrx/okrx_integration'

// relative components
import ProgressInput from './components/ProgressInput.vue'

// enum
import Status from '@/enum/modules/okrx/Status'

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
    type: Object as PropType<OkrxEntry[]>,
    required: true
  }
})

// state
const isEditing = ref(false)
const progressInput = ref<typeof ProgressInput>()

// computed
const currentOkrxEntries = computed(() => {
  var start_date = parseISO(props.currentWaypoint.date)
  var end_date = parseISO(props.currentWaypoint.date_to || '')
  return props.okrxEntries.filter((entry: OkrxEntry) => {
    var date = parseISO(entry.date)
    return (
      entry.okrx_id === props.okrx.okrx_id &&
      date.getTime() >= start_date.getTime() &&
      date.getTime() <= end_date.getTime()
    )
  })
})
const currentValue = computed(() => {
  let total = 0
  currentOkrxEntries.value.forEach((entry: OkrxEntry) => {
    total += useFloat().customParseFloat(entry.value)
  })
  return useFloat().customParseFloat(total)
})
const currentTargetValue = computed(() =>
  useOkrxTargetValue().getCurrentTargetValue(props.okrx, props.currentWaypoint)
)
const toleranceClasses = computed(() => {
  const tolerance = useOkrxTolerance().getTolerance(
    props.okrx,
    currentValue.value,
    currentTargetValue.value
  )

  console.log(props.okrx, tolerance, currentTargetValue.value)

  return useOkrxTolerance().getToleranceClasses(props.okrx, tolerance).bg_class
})
const progressPercentage = computed(() => {
  return useOkrxProgress().getProgressPercentage(
    props.okrx,
    currentValue.value,
    props.currentWaypoint
  )
})
const waypointPercentage = computed(() => {
  return useOkrxProgress().getWaypointPercentage(
    props.okrx,
    props.currentWaypoint,
    currentTargetValue.value
  )
})

// methods
function edit() {
  if (props.okrx.status === Status.Retired || okrxIntegrationStore().isAlreadyIntegrated(props.okrx.okrx_id)) {
    return
  }
  
  isEditing.value = true

  nextTick(() => {
    progressInput.value?.focus()
  })
}
</script>
