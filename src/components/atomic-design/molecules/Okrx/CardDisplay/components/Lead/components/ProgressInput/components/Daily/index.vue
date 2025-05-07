<template>
  <div
    ref="dailyInput"
    v-tippy="{ content: tooltipContent, placement: 'left', trigger: 'focusin', hideOnClick: false }"
  >
    <div class="grid gap-4 px-2" :class="`grid-cols-${dailyTargets.length}`">
      <ProgressInput
        @showTooltip="($evt) => (tooltipContent = $evt)"
        v-for="target in dailyTargets"
        :key="target.date"
        :okrx="okrx"
        :daily-target="target"
        :okrxEntries="okrxEntries"
      />
    </div>
    <div class="h-[20px] bg-gray-200 dark:bg-black-800/50"></div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// types
import type { OkrxWaypoint } from '@/types/Okrx/OkrxWaypoint'
import type { Okrx } from '@/types/Okrx/Okrx'
import type { DailyTarget } from '@/types/Okrx/DailyTarget'
import type { OkrxEntry } from '@/types/Okrx/OkrxEntry'

// relative components
import ProgressInput from './components/ProgressInput.vue'

const props = defineProps({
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

// state
const tooltipContent = ref(null)

// computed
const dailyTargets = computed(
  () => (props.currentWaypoint.daily_targets as Array<DailyTarget>) || []
)
</script>
