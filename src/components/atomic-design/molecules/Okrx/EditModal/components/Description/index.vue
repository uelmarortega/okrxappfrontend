<template>
  <div class="p-3">
    <Lag v-if="okrx.scoreboard_type == ScoreboardType.Lag" :okrx="okrx"/>
    <Lead v-else-if="okrx.scoreboard_type == ScoreboardType.Lead" :okrx="okrx"/>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// types
import type { Okrx } from '@/types/Okrx/Okrx';
import ScoreboardType from '@/enum/modules/okrx/ScoreboardType';

// relative components
import Lag from './components/Lag.vue';
import Lead from './components/Lead/index.vue';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})
</script>