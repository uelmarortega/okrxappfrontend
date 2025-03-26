<template>
  <div ref="day" :class="dayClass">
    <DetailsPopover :day="day" v-if="day.one_on_one_session">
      {{ day.date.getDate() }}
    </DetailsPopover>
    <div v-else class="dark:text-white">
      {{ day.date.getDate() }}
    </div>
  </div>
</template>

<script setup lang="ts">
//npm dependencies
import { computed } from 'vue'

// relative
import DetailsPopover from './DetailsPopover.vue'

const props = defineProps({
  day: {
    type: Object,
    required: true
  }
})

const dayClass = computed(() => {
  switch (props.day.one_on_one_session?.status) {
    case 'in-progress':
      return 'bg-warning-200 text-indigo-800'
    case 'completed':
      return 'bg-green-200 text-success-800'
    case 'missed':
      return 'bg-red-200 text-danger-800'
    default:
      return ''
  }
})
</script>