<template>
  <div>
    <div class="relative">
      <div class="flex p-2 cursor-pointer dark:text-white dark:bg-black-600" @click="$emit('fullNameClicked')">
        <div class="w-full"></div>
        <div class="ml-auto" v-tippy="'Finish'">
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
        <Button v-tippy="`<span class='capitalize'>${okrx.frequency} tracking</span>`" @click="displayMode = 'default'"
          :class="{ 'bg-white': displayMode != 'default' }" class="!px-1 block !rounded border dark:border-gray-600"></Button>
        <Button v-tippy="'Cumulative Target'" @click="displayMode = 'cumulative'"
          :class="{ 'bg-white': displayMode != 'cumulative' }" class="!px-1 block !rounded mt-1 border dark:border-gray-600"></Button>
      </div>
      <div class="p-2 dark:bg-black-600" v-if="selectedWaypoint">
        <!-- progress input -->
        <ProgressInput v-show="displayMode === 'default'" :okrx="okrx" :currentTrend="selectedWaypoint" />
        <CumulativeProgressBar v-show="displayMode === 'cumulative'" :okrx="okrx" :currentWaypoint="selectedWaypoint"
          :okrxEntries="okrxEntries" :okrxWaypointTrends="okrxWaypointTrends" />
        <Trends @selected="($evt) => (selectedWaypointId = $evt.okrx_waypoint_id)" class="mt-1" :okrx="okrx" :okrx-entries="okrxEntries"
          :okrxWaypointTrends="okrxWaypointTrends" :selectedWaypoint="selectedWaypoint" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, watch } from 'vue'
import { Button } from 'flowbite-vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'
import type { OkrxTrend, Trend } from '@/types/Okrx/OkrxTrend'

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

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  okrxTrend: {
    type: Object as PropType<OkrxTrend>,
    required: true
  },
})

// state
const selectedWaypointId = ref()
const displayMode = ref('default')

// computed
const okrxWaypointTrends = computed(() => props.okrxTrend?.trends || [])
const okrxEntries = computed(() =>
  okrxEntryStore().entries.filter((entry: OkrxEntry) => entry.okrx_id === props.okrx.okrx_id)
)
const selectedWaypoint = computed(() => props.okrxTrend.trends.find((trend: Trend) => trend.okrx_waypoint_id === selectedWaypointId.value))
const currentWaypoint = computed(() => {
  return useOkrxWaypoint().getCurrentWaypoint(props.okrx, okrxWaypointTrends.value)
})
const cumulativeTarget = computed(() => {
  return useOkrxCumulative().getOverallCumulativeTarget(props.okrx, okrxWaypointTrends.value)
})

// watch
watch(() => currentWaypoint?.value?.okrx_waypoint_id,
  (value) => {
    selectedWaypointId.value = value
  },
  { immediate: true }
)
</script>
