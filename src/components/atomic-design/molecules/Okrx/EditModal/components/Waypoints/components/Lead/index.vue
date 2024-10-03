<template>
  <WaypointsTable :okrx="okrx" :okrxWaypoints="okrxWaypoints" @updated="$evt => $emit('updated', $evt)" />
</template>
<script setup lang="ts">
// relative components
import { type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint';

// relative components
import WaypointsTable from './components/WaypointsTable/index.vue'

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  okrxWaypoints: {
    type: Array as PropType<OkrxWaypoint[]>,
    required: true
  },
})
</script>
