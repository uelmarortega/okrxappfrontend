<template>
  <div v-if="schedule">
    {{ useDateFormatter().formatDateTime(schedule.start_date + ' ' + schedule.start_time) }}

  </div>
  <div v-else class="text-muted">No Schedule</div>
</template>
<script setup lang="ts">
// npm dependencies
import { addQuarters, startOfYear, endOfQuarter, format } from 'date-fns'
import { computed } from 'vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

const props = defineProps({
  reportOut: {
    type: Object,
    required: true,
  }
})

const schedule = computed(() => {
  return props.reportOut.schedule
})


</script>