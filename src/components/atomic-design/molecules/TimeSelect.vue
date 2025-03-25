<template>
  <div>
    <div class="flex items-center gap-x-4">
      <TimeSlot :class="[isInvalidTimeRange ? 'border-red-500' : 'border-gray-300 dark:border-gray-600']" class="w-36"
        :selected="startTime" @change="$emit('update:startTime', $event.target.value)" />
      <Fa :icon="['fal', 'arrow-right']" class="dark:text-black-400" />
      <TimeSlot :class="[isInvalidTimeRange ? 'border-red-500' : 'border-gray-300 dark:border-gray-600']" class="w-36"
        :selected="endTime" @change="$emit('update:endTime', $event.target.value)" />
      <p class="text-base text-gray-600 font-normal dark:text-black-400" v-if="showDuration && !isInvalidTimeRange">
        ({{ duration }})
      </p>
    </div>
    <div class="text-red-500 mt-1" v-if="isInvalidTimeRange">
      <p class="text-base dark:text-black-400">Invalid Time</p>
      <p class="text-sm dark:text-black-400">Start time should not be greater than end time.</p>
    </div>
  </div>
</template>

<script setup>
import TimeSlot from '@/components/atomic-design/atoms/TimeSlot.vue'
import { format, formatDistanceStrict, parseISO } from 'date-fns'
import { computed } from 'vue'

const props = defineProps({
  startTime: {
    type: String,
    required: true
  },
  endTime: {
    type: String,
    required: true
  },
  showDuration: {
    type: Boolean,
    default: true
  }
})

const isInvalidTimeRange = computed(() => {
  if (props.startTime) {
    return props.startTime >= props.endTime
  }
  return null
})

const duration = computed(() => {
  try {
    let startTime = parseISO(format(new Date(), 'yyyy-MM-dd ') + props.startTime)
    let endTime = parseISO(format(new Date(), 'yyyy-MM-dd ') + props.endTime)

    return formatDistanceStrict(startTime, endTime)
  } catch (error) {
    return null
  }
})
</script>
