<template>
  <Lag v-if="okrx.scoreboard_type == 'lag'" :okrx="okrx"/>
  <Lead v-else-if="okrx.scoreboard_type == 'lead'" :okrx="okrx"/>
</template>
<script setup lang="ts">
// npm dependencies
import type { PropType } from 'vue';

// types
import type { Okrx } from '@/types/Okrx/Okrx';

// relative components
import Lag from './components/Lag.vue';
import Lead from './components/Lead.vue';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})
</script>