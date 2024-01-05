<template>
  <div>
    <div class="relative bg-white">
      <div class="flex p-2 cursor-pointer">
        <div  @click="update" class="w-full"></div>
        <div class="ml-auto" v-tippy="'Finish'"  >
          <!-- Cumulative Value -->
          {{
            useOkrxMeasurementType().getValueWithMeasurementTypeStr(
              okrx.measurement_type,
              cumulativeTarget
            )
          }}
        </div>
      </div>
      <div class="absolute right-0 top-0 py-1 translate-x-[50%]">
        <Button
          v-tippy="`<span class='capitalize'>${okrx.frequency} tracking</span>`"
          @click="displayMode = 'default'"
          :class="{ 'bg-white': displayMode != 'default' }"
          class="!px-1 block !rounded border"
        ></Button>
        <Button
          v-tippy="'Cumulative Target'"
          @click="displayMode = 'cumulative'"
          :class="{ 'bg-white': displayMode != 'cumulative' }"
          class="!px-1 block !rounded mt-1 border"
        ></Button>
      </div>
      <div class="p-2" v-if="selectedWaypoint">
        <!-- progress input -->
        <ProgressInput
          v-show="displayMode === 'default'"
          :okrx="okrx"
          :currentWaypoint="selectedWaypoint"
          :okrxEntries="okrxEntries"
        />
        <CumulativeProgressBar
          v-show="displayMode === 'cumulative'"
          :okrx="okrx"
          :currentWaypoint="selectedWaypoint"
          :okrxEntries="okrxEntries"
          :okrxWaypoints="okrxWaypoints"
        />
        <Trends
          @selected="($evt) => (selectedWaypoint = $evt)"
          class="mt-1"
          :okrx="okrx"
          :okrx-entries="okrxEntries"
          :okrx-waypoints="okrxWaypoints"
          :selectedWaypoint="selectedWaypoint"
        />
      </div>
    </div>
    <UpdateScoreBoard ref="updateModal" :okrx="okrx" v-if="okrx"/>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, watch } from 'vue'
import { Button } from 'flowbite-vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'

// composables
import useOkrxCumulative from '@/composables/utils/Okrx/Lead/useOkrxCumulative'
import useOkrxWaypoint from '@/composables/utils/Okrx/Lead/useOkrxWaypoint'
import useOkrxMeasurementType from '@/composables/utils/Okrx/useOkrxMeasurementType'

// stores
import { okrxEntryStore } from '@/stores/okrx/okrx_entry'

// relative components
import ProgressInput from './components/ProgressInput/index.vue'
import CumulativeProgressBar from './components/CumulativeProgressBar.vue'
import Trends from './components/Trends/index.vue'

//atomic component
import UpdateScoreBoard from '@/components/atomic-design/molecules/Scoreboard/Edit/index.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})



// state
const selectedWaypoint = ref<OkrxWaypoint>()
const displayMode = ref('default')
const updateModal = ref()

// computed
const okrxWaypoints = computed(() => useOkrxWaypoint().getWaypoints(props.okrx))
const okrxEntries = computed(() =>
  okrxEntryStore().entries.filter((entry: OkrxEntry) => entry.okrx_id === props.okrx.okrx_id)
)
const currentWaypoint = computed(() => {
  return useOkrxWaypoint().getCurrentWaypoint(props.okrx, okrxWaypoints.value)
})
const cumulativeTarget = computed(() => {
  return useOkrxCumulative().getOverallCumulativeTarget(props.okrx, okrxWaypoints.value)
})

// watch
watch(
  currentWaypoint,
  (currentWaypoint) => {
    selectedWaypoint.value = currentWaypoint
  },
  { immediate: true }
)


function update(){
    updateModal.value.show()
}
</script>
