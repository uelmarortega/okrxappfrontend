<template>
    <span v-if="rate" >
        <b :class="textColor">{{ roundRate+'%' }}</b>
    </span>
    <span v-else>
        <b class="text-gray-500">--</b>
    </span>
</template>
<script setup lang="ts">
//npm  dependencies
import { computed } from 'vue'

const props = defineProps({
  rate: {
    type: Number,
  }
})

const roundRate = computed(() => {
  return props.rate ? Math.round(props.rate) : 0
})

const textColor = computed(() => {
  if (roundRate.value >= 100) {
    return 'text-green-500'
  } else if (roundRate.value >= 70) {
    return 'text-yellow-300'
  } else {
    return 'text-red-500'
  }
})
</script>