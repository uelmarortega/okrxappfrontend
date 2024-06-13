<template>
<div>
      <!-- @vue-ignore -->
    <div class="absolute bottom-2 right-1 font-bold pr-3" :class="`text-[${toleranceClasses.color}]`">{{ currentValue }}</div>
        <!-- @vue-ignore -->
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

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'

//composables
import useOkrxProgress from '@/composables/utils/Okrx/Lead/useOkrxProgress'
import useOkrxCumulative from '@/composables/utils/Okrx/Lead/useOkrxCumulative'
import useOkrxWaypoint from '@/composables/utils/Okrx/Lead/useOkrxWaypoint'
import useOkrxTolerance from '@/composables/utils/Okrx/Lead/useOkrxTolerance'

// stores
import { okrxEntryStore } from '@/stores/okrx/okrx_entry'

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
// computed
const okrxWaypoints = computed(() => useOkrxWaypoint().getWaypoints(props.okrx))
const okrxEntries = computed(() =>
  okrxEntryStore().entries.filter((entry: OkrxEntry) => entry.okrx_id === props.okrx.okrx_id)
)
const overallCumulativeTarget = computed(() =>
  useOkrxCumulative().getOverallCumulativeTarget(props.okrx, okrxWaypoints.value)
)
const waypointTarget = computed(() =>
  useOkrxCumulative().getCurrentCumulativeTarget(props.okrx, okrxWaypoints.value)
)

const cumulativeProgress = computed(() =>
  useOkrxCumulative().getCumulativeProgress(props.okrx, okrxEntries.value)
)

const progressPercentage = computed(() => {
  return useOkrxProgress().getPercentage(cumulativeProgress.value, overallCumulativeTarget.value)
})
const toleranceClasses = computed(() => {
  const tolerance = useOkrxTolerance().getTolerance(
    props.okrx,
    cumulativeProgress.value,
    waypointTarget.value
  )

  return useOkrxTolerance().getToleranceClasses(props.okrx, tolerance, true).bg_class
})


</script>