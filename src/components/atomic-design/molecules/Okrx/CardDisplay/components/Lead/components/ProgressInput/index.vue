<template>
  <div>
    <Daily
      v-if="okrx.frequency == 'daily'"
      :okrx="okrx"
      :currentWaypoint="currentWaypoint"
      :okrxEntries="okrxEntries"
    />
    <Weekly
      v-if="okrx.frequency == 'weekly'"
      :okrx="okrx"
      :currentWaypoint="currentWaypoint"
      :okrxEntries="okrxEntries"
    />
    <Fortnightly
      v-if="okrx.frequency == 'fortnightly'"
      :okrx="okrx"
      :currentWaypoint="currentWaypoint"
      :okrxEntries="okrxEntries"
    />
    <Monthly
      v-if="okrx.frequency == 'monthly'"
      :okrx="okrx"
      :currentWaypoint="currentWaypoint"
      :okrxEntries="okrxEntries"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import type { PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'

// relative components
import Daily from './components/Daily/index.vue'
import Weekly from './components/Weekly/index.vue'
import Fortnightly from './components/Fortnightly/index.vue'
import Monthly from './components/Monthly/index.vue'

defineProps({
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
  }
})
</script>
