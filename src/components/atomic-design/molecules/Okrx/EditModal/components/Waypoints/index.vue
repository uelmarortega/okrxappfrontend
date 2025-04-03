<template>
  <div>
    <div v-if="!isLoading" class="my-auto p-4">
      <div class="font-semibold mb-1 dark:text-black-400">Scoreboard Waypoints</div>
      <div class="mb-3 rounded">
        <Lag v-if="okrx.scoreboard_type == ScoreboardType.Lag" :okrx="okrx" :okrxWaypoints="okrxWaypoints" @updated="handleWaypointUpdated" @created="handleCreated" @deleted="handleDeleted" />
        <Lead v-else-if="okrx.scoreboard_type == ScoreboardType.Lead" :okrx="okrx" :okrxWaypoints="okrxWaypoints" @updated="handleWaypointUpdated" />
      </div>

      <div class="font-semibold mb-1 dark:text-black-400">Graphical View</div>
      <GraphicalDisplay
        class="bg-white rounded border border-gray-300 p-3 h-[300px] dark:bg-black-900 dark:text-black-400 dark:border-gray-600"
        :okrx="okrx"
        :okrxWaypoints="okrxWaypoints"
        :okrxEntries="okrxEntries"
      />
    </div>
    <div v-else class="p-4">
      <LoaderPlaceholder />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref, type PropType } from 'vue'

// stores
import { okrxStore } from '@/stores/okrx/okrx'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'
import ScoreboardType from '@/enum/modules/okrx/ScoreboardType'

// common components
import GraphicalDisplay from '@/components/atomic-design/molecules/Okrx/GraphicalDisplay/index.vue'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';

// relative components
import Lag from './components/Lag/index.vue'
import Lead from './components/Lead/index.vue'
import { parseISO } from 'date-fns'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})

// refs
const okrxWaypoints = ref<OkrxWaypoint[]>([])
const okrxEntries = ref<OkrxEntry[]>([])
const isLoading = ref(true)

// functions
function handleCreated(data: OkrxWaypoint) {
  okrxWaypoints.value.push(data)
  okrxWaypoints.value.sort((a: any, b: any) => parseISO(a.date).getTime() - parseISO(b.date).getTime())
}
function handleDeleted(data: OkrxWaypoint) {
  okrxWaypoints.value = okrxWaypoints.value.filter((waypoint) => waypoint.okrx_waypoint_id !== data.okrx_waypoint_id)
}
function fetch() {
  okrxStore().find(props.okrx.okrx_id, {
    eager_loads: [
      'okrxEntries',
      'okrxWaypoints'
    ],
  }, null, false, true).then((data) => {
    okrxWaypoints.value = data.okrx_waypoints.sort((a: any, b: any) => parseISO(a.date).getTime() - parseISO(b.date).getTime())
    okrxEntries.value = data.okrx_entries.sort((a: any, b: any) => parseISO(a.date).getTime() - parseISO(b.date).getTime())
    isLoading.value = false
  })
}
function handleWaypointUpdated(data: OkrxWaypoint) {
  okrxWaypoints.value = okrxWaypoints.value.map((waypoint) => {
    if (waypoint.okrx_waypoint_id === data.okrx_waypoint_id) {
      return data
    }

    return waypoint
  })
}

onMounted(() => {
  fetch()
})
</script>
