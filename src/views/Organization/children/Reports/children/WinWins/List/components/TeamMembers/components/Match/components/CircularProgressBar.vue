<template>
  <div class="relative w-20 h-20">
    <svg class="w-full h-full" viewBox="0 0 100 100">
      <!-- Background circle -->
      <circle class="text-gray-200 stroke-current" stroke-width="10" cx="50" cy="50" r="40" fill="transparent"></circle>
      <!-- Progress circle -->
      <circle :class="dayClass" class="progress-ring__circle stroke-current" stroke-width="10" stroke-linecap="round"
        cx="50" cy="50" r="40" fill="transparent" stroke-dasharray="251.2"
        :stroke-dashoffset="`calc(251.2px - (251.2px * ${completionPercentage}) / 100)`"></circle>
    </svg>

    <div class="absolute inset-0 flex items-center justify-center">
      <span class="text-[14px] font-semibold dark:text-white">{{ formatPercentage(completionPercentage) }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { computed } from 'vue'


const props = defineProps({
  completionPercentage: {
    type: Number,
    required: true,
  },
  toleranceFrom: {
    type: Number,
    default: 70,
  },
  toleranceTo: {
    type: Number,
    default: 50,
  },
})

const dayClass = computed(() => {
  if (props.completionPercentage >= props.toleranceFrom) {
    return 'text-green-500';
  } else if (props.completionPercentage >= props.toleranceTo) {
    return 'text-yellow-500';
  } else {
    return 'text-red-500';
  }
})

function formatPercentage(percentage: number) {
  if (percentage % 1 === 0) {
    return percentage.toFixed(0) + '%';
  } else {
    return percentage.toFixed(2) + '%';
  }
}

</script>

<style lang="scss" scoped>
.text-green-500 {
  stroke: #10b981;
}

.text-yellow-500 {
  stroke: #f59e0b;
}

.text-red-500 {
  stroke: #ef4444;
}
</style>
