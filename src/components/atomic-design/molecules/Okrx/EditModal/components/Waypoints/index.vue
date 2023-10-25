<template>
  <div>
    <div class="my-auto p-4">
      <div class="font-semibold mb-1">
        Scoreboard Waypoints
      </div>
      <div class="mb-3 rounded">
        <Lag v-if="okrx.scoreboard_type == ScoreboardType.Lag" :okrx="okrx" />
        <Lead v-else-if="okrx.scoreboard_type == ScoreboardType.Lead" :okrx="okrx" />
      </div>
      
      <div class="font-semibold mb-1">
        Graphical View
      </div>
      <GraphicalDisplay class="bg-white rounded border border-gray-300 p-3 h-[300px]" :okrx="okrx" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue';

// types
import type { Okrx } from '@/types/Okrx/Okrx';
import ScoreboardType from '@/enum/modules/okrx/ScoreboardType';

// common components
import GraphicalDisplay from '@/components/atomic-design/molecules/Okrx/GraphicalDisplay/index.vue'

// relative components
import Lag from './components/Lag/index.vue'
import Lead from './components/Lead/index.vue';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})
</script>