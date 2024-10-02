<template>
  <div>
    <WaypointsTable :okrx="okrx" :okrxWaypoints="okrxWaypoints" @created="$evt => $emit('created', $evt)"
      @updated="$evt => $emit('updated', $evt)" @deleted="$evt => $emit('deleted', $evt)" />
  </div>
</template>
<script setup lang="ts">
// relative components
import { type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// relative components
import WaypointsTable from './components/WaypointsTable/index.vue'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint';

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
