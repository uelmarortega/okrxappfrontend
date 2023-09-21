<template>
  <div class="flex items-center space-x-4">
    <TimeSlot v-model="form.start_time" />
    <Fa :icon="['fal', 'arrow-right']" />
    <TimeSlot v-model="form.end_time" />
  </div>
</template>

<script setup>
import TimeSlot from '@/components/atomic-design/atoms/TimeSlot.vue'

const props = defineProps({
  form: {
    type: String,
    required: true
  }
})
</script>
