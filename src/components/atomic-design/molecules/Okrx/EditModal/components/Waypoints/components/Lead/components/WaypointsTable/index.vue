<template>
  <DailyFrequency v-if="okrx.frequency == Frequency.Daily" :okrx="okrx" :okrxWaypoints="okrxWaypoints" @updated="$evt => $emit('updated', $evt)" />
  <OtherFrequency v-else :okrx="okrx" :okrxWaypoints="okrxWaypoints" @updated="$evt => $emit('updated', $evt)" />
</template>
<script setup lang="ts">
// relative components
import { type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'

// enum
import Frequency from '@/enum/modules/okrx/Frequency'

// relative components
import DailyFrequency from './components/DailyFrequency/index.vue'
import OtherFrequency from './components/OtherFrequency/index.vue'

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
