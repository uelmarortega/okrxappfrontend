<template>
  <div>
    <div class="relative bg-gray-50 bg-opacity-25">
      <div
        class="absolute progress h-full flex w-[0px] items-end transition-all duration-500 cursor-pointer"
        :class="[toleranceClasses.bg_class,{'rounded-b': isLastMainGoal}]"
        :style="{ width: progressPercentage + '%' }"
      >
        <!-- progress bar -->
      </div>

      <div class="flex relative p-2 cursor-pointer " @click="openEditModal">
        <div>
          <span class="text-xs text-gray-500 " :class="{'text-white': progressPercentage > 0}">{{ type === 'xfactor' ? 'XFactor' : 'Key Result' }}</span>
          <!-- Full Name Preview  -->
          <div class="overflow-hidden truncate" :class="[{'text-white': progressPercentage > 80},{'w-[290px]':!showAll},,{'w-[490px]':showAll}]">{{ okrx.objective_statement ?? okrx.xfactor_statement}}</div>
        </div>

      </div>
    </div>
    <OkrxEditModal ref="okrxEditModal" :okrx="okrx"/>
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

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  isLastMainGoal: {
    type: Boolean
  },
    showAll: {
    type: Boolean,
    default: false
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
  if(props.showAll){
    okrxEditModal!.value!.show()
  }
}

const type = computed(() => {
  return props.okrx.type
})

</script>
