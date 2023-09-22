<template>
  <div>
    <div>{{ timeSlot }}</div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'
import { format, nextDay, setHours, setMinutes } from 'date-fns'

// common libs
import GetZonedTimeToUtc from '@/lib/Schedule/GetZonedTimeToUtc'

// props
const props = defineProps({
  time: {
    type: Object,
    required: true
  }
})

const timeSlot = computed(() => {
  var date = GetZonedTimeToUtc(props.time, props.time?.start_time)
  return format(date, 'h:mm	a')
})
</script>
