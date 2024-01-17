<template>
  <div>
    <Lag v-if="okrx.scoreboard_type == 'lag'" :okrx="okrx" :height="height" />
    <Lead v-else-if="okrx.scoreboard_type == 'lead'" :okrx="okrx" />

    <HowToRead :okrx="okrx" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import type { PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// relative components
import Lag from './components/Lag.vue'
import Lead from './components/Lead.vue'
import HowToRead from './components/HowToRead.vue'

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  height: {
    type: Number,
    default: 200
  },
})
</script>
