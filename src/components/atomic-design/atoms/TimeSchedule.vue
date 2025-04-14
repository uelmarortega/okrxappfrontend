<template>
  <div v-if="time" class="dark:text-black-400">
    <div v-tippy="{ content: `${formattedTime}`, placement: 'top' }">{{ timeSlot }}</div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'
import { format } from 'date-fns'
import { formatToTimeZone } from 'date-fns-timezone'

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
  try {
    var startTime = GetZonedTimeToUtc(props.time, props.time?.start_time)
    var endTime = GetZonedTimeToUtc(props.time, props.time?.end_time)
    return format(startTime, 'h:mm	a') + " - " + format(endTime, 'h:mm  a')
  } catch (error) {
    console.error(error)
    return
  }
})

const formattedTime = computed(() => {
  if (props.time?.formatted_time) {
    const date = new Date(props.time?.formatted_time)
    const format = 'h:mm A, [GMT]Z (z)'
    return formatToTimeZone(date, format, { timeZone: props.time?.timezone })
  }
  return
})

</script>
