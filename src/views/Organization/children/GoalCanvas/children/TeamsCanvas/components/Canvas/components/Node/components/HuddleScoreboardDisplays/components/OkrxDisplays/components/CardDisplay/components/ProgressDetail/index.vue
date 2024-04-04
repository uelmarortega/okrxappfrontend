<template>
  <Lag v-if="okrx.scoreboard_type == ScoreboardType.Lag" :okrx="okrx" :showAll="showAll"/>
  <Lead v-else :okrx="okrx" :showAll="showAll"/>
</template>
<script setup lang="ts">
// npm dependencies
import type { PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'

// relative components
import Lag from './components/Lag.vue'
import Lead from './components/Lead.vue'
import ScoreboardType from '@/enum/modules/okrx/ScoreboardType';

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  showAll: {
    type: Boolean,
    default: false
  }
})
</script>
