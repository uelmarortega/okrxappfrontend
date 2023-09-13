<template>
  <div>
    <Daily v-if="okrx.frequency == 'daily'" :okrx="okrx" :currentWaypoint="currentWaypoint" :okrxEntries="okrxEntries"/>
    <Fortnightly v-if="okrx.frequency == 'fortnightly'" :okrx="okrx" :currentWaypoint="currentWaypoint" :okrxEntries="okrxEntries"/>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import type { PropType } from 'vue';

// types
import type { Okrx } from '@/types/Okrx/Okrx';
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint';

// relative components
import Daily from './components/Daily/index.vue';
import Fortnightly from './components/Fortnightly/index.vue';
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  currentWaypoint: {
    type: Object as PropType<OkrxWaypoint>,
    required: true
  },
  okrxEntries: {
    type: Object as PropType<OkrxEntry[]>,
    required: true
  },
})
</script>