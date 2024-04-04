<template>
  <div>
    <div class="relative bg-gray-50 bg-opacity-25">
      <div class="absolute progress h-full flex w-[0px] items-end transition-all duration-500 cursor-pointer"
        :class="[toleranceClasses.bg_class]" :style="{ width: progressPercentage + '%' }">
        <!-- progress bar -->
      </div>

      <div class="flex relative p-2 cursor-pointer items-center" @click="openEditModal">
        <div class="grow">
          <span class="text-xs text-gray-500 ">{{ type === 'xfactor' ?
          'XFactor' : 'Key Result' }}</span>
          <!-- Full Name Preview  -->
          <div class="line-clamp-1"
            :class="[{ 'text-white': progressPercentage > 80 }]">
            {{
          okrx.type == OkrxType.Okr ? okrx.objective_statement : okrx.xfactor_statement }}</div>
        </div>
        <div class="pl-2" v-if="okrx.status === Status.Draft">
          <ConverterObjectResult v-if="okrx.type === 'okr'" :okrx="okrx" />
          <ConverterXFactor v-if="okrx.type === 'xfactor'" :okrx="okrx" />
        </div>
      </div>
    </div>
    <OkrxEditModal ref="okrxEditModal" :okrx="okrx" v-if="okrx.status !== Status.Draft" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'
import type { PropType } from 'vue'

// composables
import useOkrxWaypoint from '@/composables/utils/Okrx/Lag/useOkrxWaypoint'
import useOkrxTolerance from '@/composables/utils/Okrx/Lag/useOkrxTolerance'
import useOkrxProgress from '@/composables/utils/Okrx/Lag/useOkrxProgress'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

//common component
import OkrxEditModal from '@/components/atomic-design/molecules/Okrx/EditModal/index.vue'
import ConverterXFactor from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/XFactors/components/XFactor/components/Converter/index.vue'
import ConverterObjectResult from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/ObjectiveStatement/components/Converter/index.vue'
//enum
import Status from '@/enum/modules/okrx/Status'
import OkrxType from '@/enum/modules/okrx/OkrxType'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})
// state
const okrxEditModal = ref<typeof OkrxEditModal>()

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

function openEditModal() {
  if (props.okrx.status !== Status.Draft) {
    okrxEditModal!.value!.show()
  }
}

const type = computed(() => {
  return props.okrx.type
})

</script>
