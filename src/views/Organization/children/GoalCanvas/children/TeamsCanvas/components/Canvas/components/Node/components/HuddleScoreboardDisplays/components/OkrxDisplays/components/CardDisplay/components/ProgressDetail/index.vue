<template>
  <Lag v-if="okrx.scoreboard_type == ScoreboardType.Lag || okrx.type == OkrxType.Okr" :okrx="okrx"/>
  <Lead v-else :okrx="okrx"/>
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
import OkrxType from '@/enum/modules/okrx/OkrxType';

defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})

</script>
