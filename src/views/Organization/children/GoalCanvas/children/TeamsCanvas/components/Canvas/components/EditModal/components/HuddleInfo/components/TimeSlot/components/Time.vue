<template>
  <label for="time_slot" class="text-[.875rem] leading-normal text-gray-600 dark:text-black-400 font-normal">Time Slot</label>
  <div id="time_slot">
    <div class="w-full">
      <TimeSlot :class="[isInvalidTimeRange ? 'border-red-500' : 'border-gray-300 dark:border-gray-600']" class="w-1/2"
        :selected="form.start_time" @change="updateValues" />
      <div class="text-red-500 mt-1" v-if="isInvalidTimeRange">
        <p class="text-base">Invalid Time</p>
        <p class="text-sm">Start time should not be greater than end time.</p>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import TimeSlot from '@/components/atomic-design/atoms/TimeSlot.vue'
import { format, parseISO } from 'date-fns';
import { ref } from 'vue'

const props = defineProps({
  form: {
    type: Object,
    required: true
  }
})

const isInvalidTimeRange = ref(false)

function updateValues(value: any) {
  let startTime = parseISO(format(new Date(), 'yyyy-MM-dd ') + value.target.value)
  let endTime = parseISO(format(new Date(), 'yyyy-MM-dd ') + props.form.end_time)
  if (startTime < endTime) {
    props.form.start_time = value.target.value
  } else {
    isInvalidTimeRange.value = true
  }

}


</script>
