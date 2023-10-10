<template>
  <div class="flex items-center gap-x-4">
    <TimeSlot :selected="startTime" @change="$emit('update:startTime', $event.target.value)" />
    <Fa :icon="['fal', 'arrow-right']" />
    <TimeSlot :selected="endTime" @change="$emit('update:endTime', $event.target.value)" />
  </div>
</template>

<script setup>
import TimeSlot from '@/components/atomic-design/atoms/TimeSlot.vue'

const props = defineProps({
  startTime: {
    type: String,
    required: true,
  },
  endTime: {
    type: String,
    required: true
  }
})
</script>
