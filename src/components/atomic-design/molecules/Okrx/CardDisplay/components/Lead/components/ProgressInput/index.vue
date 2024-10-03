<template>
  <div>
    <Daily
      v-if="okrx.frequency == 'daily'"
      :okrx="okrx"
      :currentWaypoint="currentTrend"
      :okrxEntries="okrxEntries"
    />
    <Weekly
      v-if="okrx.frequency == 'weekly'"
      :okrx="okrx"
      :currentWaypoint="currentTrend"
      :okrxEntries="okrxEntries"
    />
    <Fortnightly
      v-if="okrx.frequency == 'fortnightly'"
      :okrx="okrx"
      :currentWaypoint="currentTrend"
      :okrxEntries="okrxEntries"
    />
    <Monthly
      v-if="okrx.frequency == 'monthly'"
      :okrx="okrx"
      :currentWaypoint="currentTrend"
      :okrxEntries="okrxEntries"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { Trend } from '@/types/Okrx/OkrxTrend'

// relative components
import Daily from './components/Daily/index.vue'
import Weekly from './components/Weekly/index.vue'
import Fortnightly from './components/Fortnightly/index.vue'
import Monthly from './components/Monthly/index.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
  currentTrend: {
    type: Object as PropType<Trend>,
    required: true
  },
})

// computed
const okrxEntries = computed(() => props.currentTrend.okrx_entries)
</script>
