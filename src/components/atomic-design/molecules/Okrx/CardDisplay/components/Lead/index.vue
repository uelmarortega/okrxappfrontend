<template>
  <div>
    <div class="relative bg-white">
      <div class="flex p-2">
        <div class="ml-auto">
          <!-- Cumulative Value -->
          {{ useOkrxMeasurementType().getValueWithMeasurementTypeStr(okrx.measurement_type, cumulativeTarget) }}
        </div>
      </div>
      <div class="absolute right-0 top-0 py-1 translate-x-[50%]">
        <Button @click="displayMode = 'default'" :class="{ 'bg-white' : displayMode != 'default' }" class="!px-1 block !rounded border"></Button>
        <Button @click="displayMode = 'cumulative'" :class="{ 'bg-white' : displayMode != 'cumulative' }" class="!px-1 block !rounded mt-1 border"></Button>
      </div>
      <div class="p-2" v-if="selectedWaypoint">
        <!-- progress input -->
        <ProgressInput v-show="displayMode === 'default'" :okrx="okrx" :currentWaypoint="selectedWaypoint"
          :okrxEntries="okrxEntries" />
        <CumulativeProgressBar v-show="displayMode === 'cumulative'" :okrx="okrx" :currentWaypoint="selectedWaypoint"
          :okrxEntries="okrxEntries" :okrxWaypoints="okrxWaypoints" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, watch } from 'vue';
import { Button } from 'flowbite-vue';

// types
import type { Okrx } from '@/types/Okrx/Okrx';
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint';

// composables
import useOkrxCumulative from '@/composables/utils/Okrx/Lead/useOkrxCumulative';
import useOkrxWaypoint from '@/composables/utils/Okrx/Lead/useOkrxWaypoint';
import useOkrxMeasurementType from '@/composables/utils/Okrx/useOkrxMeasurementType';

// relative components
import ProgressInput from './components/ProgressInput/index.vue';
import CumulativeProgressBar from './components/CumulativeProgressBar.vue';
import { okrxEntryStore } from '@/stores/okrx/okrx_entry';
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})

// state
const selectedWaypoint = ref<OkrxWaypoint>()
const displayMode = ref('default')

// computed
const okrxWaypoints = computed(() => useOkrxWaypoint().getWaypoints(props.okrx))
const okrxEntries = computed(() => okrxEntryStore().entries.filter((entry: OkrxEntry) => entry.okrx_id === props.okrx.okrx_id))
const currentWaypoints = computed(() => {
  return useOkrxWaypoint().getCurrentWaypoints(props.okrx, okrxWaypoints.value)
})
const cumulativeTarget = computed(() => {
  return useOkrxCumulative().getOverallCumulativeTarget(props.okrx, okrxWaypoints.value)
})

// watch
watch(currentWaypoints, (currentWaypoints) => {
  selectedWaypoint.value = currentWaypoints.current_waypoint
}, { immediate: true })
</script>