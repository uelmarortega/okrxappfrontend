<template>
  <div v-if="!isLoading">
    <Lag v-if="okrx.scoreboard_type == 'lag'" :okrx="okrx" :height="height" :okrxWaypoints="localOkrxWaypoints"
      :okrxEntries="localOkrxEntries" />
    <Lead v-else-if="okrx.scoreboard_type == 'lead'" :okrx="okrx" :okrxWaypoints="localOkrxWaypoints"
      :okrxEntries="localOkrxEntries" />

    <HowToRead :okrx="okrx" />
  </div>
  <div v-else class="p-4">
    <LoaderPlaceholder />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref, watch, type PropType } from 'vue'
import { parseISO } from 'date-fns'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'

// stores
import { okrxStore } from '@/stores/okrx/okrx'

// computed
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue';

// relative components
import Lag from './components/Lag.vue'
import Lead from './components/Lead.vue'
import HowToRead from './components/HowToRead.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  okrxWaypoints: {
    type: Array as PropType<OkrxWaypoint[]>,
  },
  okrxEntries: {
    type: Array as PropType<OkrxEntry[]>,
  },
  height: {
    type: Number,
    default: 200
  },
})

// refs
const localOkrxWaypoints = ref<OkrxWaypoint[]>([])
const localOkrxEntries = ref<OkrxEntry[]>([])
const isLoading = ref(false)

// functions
function fetch() {
  isLoading.value = true
  okrxStore().find(props.okrx.okrx_id, {
    eager_loads: [
      'okrxEntries',
      'okrxWaypoints'
    ],
  }, null, false, true).then((data) => {
    localOkrxWaypoints.value = data.okrx_waypoints.sort((a: any, b: any) => parseISO(a.date).getTime() - parseISO(b.date).getTime())
    localOkrxEntries.value = data.okrx_entries.sort((a: any, b: any) => parseISO(a.date).getTime() - parseISO(b.date).getTime())
    isLoading.value = false
  })
}

onMounted(() => {
  if (props.okrxWaypoints && props.okrxEntries) {
    localOkrxWaypoints.value = props.okrxWaypoints
    localOkrxEntries.value = props.okrxEntries
  } else {
    fetch()
  }
})
watch(() => [props.okrxWaypoints, props.okrxEntries], () => {
  if (props.okrxWaypoints && props.okrxEntries) {
    localOkrxWaypoints.value = props.okrxWaypoints
    localOkrxEntries.value = props.okrxEntries
  }
})
</script>
