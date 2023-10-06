<template>
  <div>
    <Lag v-if="okrx.scoreboard_type == 'lag'" :okrx="okrx" />
    <Lead v-else-if="okrx.scoreboard_type == 'lead'" :okrx="okrx" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import type { PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx';

// relative components
import Lag from './components/Lag/index.vue';
import Lead from './components/Lead/index.vue';

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})
</script>