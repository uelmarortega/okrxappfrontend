<template>
  <WaypointsTable :okrx="okrx" />
</template>
<script setup lang="ts">
// relative components
import { type PropType } from 'vue';

// types
import type { Okrx } from '@/types/Okrx/Okrx';

// relative components
import WaypointsTable from './components/WaypointsTable/index.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})
</script>