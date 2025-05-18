<template>
  <div class="flex relative items-center justify-center">
    <!-- @vue-ignore -->
    <PopoverSessions :referenceProps="{ class: 'grow flex-col flex' }" :winWins="winWins" :sessions="sessionMatched"
      :sessionCompleted="sessionCompleted" :sessionTotal="sessionTotal" :cell="cell" :cellHeader="cellHeader"
      :activeView="activeView" :completionRate="completionPercentage">
      <div ref="day" class="cursor-pointer flex h-[50px] w-full justify-center items-center" :class="dayClass">
      </div>
    </PopoverSessions>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// relative components
import PopoverSessions from './PopoverSessions.vue'

// types
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport';

const props = defineProps({
  winWins: {
    type: Array as PropType<WinWinReport[]>,
    required: true
  },
  sessionMatched: {
    type: Array,
  },
  cell: {
    type: Object,
    required: true
  },
  cellHeader: {
    type: null,
  },
  activeView: {
    type: String,
    required: true
  },
  sessionTotal: {
    type: Number,
    default: 0,
  },
  sessionCompleted: {
    type: Number,
    default: 0,
  },
  toleranceFrom: {
    type: Number,
    default: 80,
  },
  toleranceTo: {
    type: Number,
    default: 50,
  },
})

// Calculate the completion percentage
const completionPercentage = computed(() => {
  if (props.sessionTotal === 0) return 0
  return (props.sessionCompleted / props.sessionTotal) * 100
})

// Determine the class based on the percentage and tolerances
const dayClass = computed(() => {
  if (completionPercentage.value >= props.toleranceFrom) {
    return 'success'
  } else if (completionPercentage.value >= props.toleranceTo) {
    return 'yellow'
  } else if (props.sessionTotal === 0) {
    return 'gray'
  }
  else {
    return 'danger'
  }
})

</script>

<style lang="scss" scoped>
.success {
  color: #34D188 !important;
  background-color: #d9fbea;
}

.yellow {
  color: #FFA953 !important;
  background-color: #ffeee2;
}

.danger {
  color: #FF4E66 !important;
  background-color: #ffe7e6;
}

.gray {
  color: #F9FAFB !important;
  background-color: #E5E7EB;
}

.dark .gray {
  background-color: #1f2937; // dark:bg-black-800
}
</style>
