<template>
  <div>
    <div class="relative bg-gray-50 bg-opacity-25">
      <div class="absolute progress h-full flex w-[0px] items-end transition-all duration-500 cursor-pointer"
        :class="[toleranceClasses]" :style="{ width: progressPercentage + '%' }">
        <!-- progress bar -->
      </div>

      <div class="flex relative p-2 cursor-pointer items-center" @click="openEditModal">
        <div class="grow">
          <div class="text-xs text-gray-500 ">{{ 'XFactor' }}</div>
          <!-- Full Name Preview  -->
          <div class="line-clamp-1" :class="[{ 'text-white': progressPercentage > 80 }]">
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
import useOkrxWaypoint from '@/composables/utils/Okrx/Lead/useOkrxWaypoint'
import useOkrxTolerance from '@/composables/utils/Okrx/Lead/useOkrxTolerance'
import useOkrxProgress from '@/composables/utils/Okrx/Lead/useOkrxProgress'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

//common component
import OkrxEditModal from '@/components/atomic-design/molecules/Okrx/EditModal/index.vue'
import ConverterXFactor from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/XFactors/components/XFactor/components/Converter/index.vue'
import ConverterObjectResult from '@/components/atomic-design/molecules/Okrx/Brainstorm/components/Okrx/components/ObjectiveStatement/components/Converter/index.vue'
//enum
import Status from '@/enum/modules/okrx/Status'
import OkrxType from '@/enum/modules/okrx/OkrxType'
import useOkrxCumulative from '@/composables/utils/Okrx/Lead/useOkrxCumulative'
import { okrxEntryStore } from '@/stores/okrx/okrx_entry'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})
// state
const okrxEditModal = ref<typeof OkrxEditModal>()

// computed
const okrxEntries = computed(() =>
  okrxEntryStore().entries.filter((entry) => entry.okrx_id === props.okrx.okrx_id)
)
const okrxWaypoints = computed(() => useOkrxWaypoint().getWaypoints(props.okrx))
const cumulativeProgress = computed(() =>
  useOkrxCumulative().getCumulativeProgress(props.okrx, okrxEntries.value)
)
const waypointTarget = computed(() =>
  useOkrxCumulative().getCurrentCumulativeTarget(props.okrx, okrxWaypoints.value)
)
const overallCumulativeTarget = computed(() =>
  useOkrxCumulative().getOverallCumulativeTarget(props.okrx, okrxWaypoints.value)
)
const toleranceClasses = computed(() => {
  const tolerance = useOkrxTolerance().getCumulativeTolerance(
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

function openEditModal() {
  if (props.okrx.status !== Status.Draft) {
    okrxEditModal!.value!.show()
  }
}

const type = computed(() => {
  return props.okrx.type
})

</script>
