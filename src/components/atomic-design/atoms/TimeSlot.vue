<template>
  <select
    id="times"
    name="select"
    class="h-[calc(1.5em+0.75rem+2px)] py-[0.375rem] pl-[0.75rem] !pr-[1.74rem] font-normal leading-normal bg-white border border-gray-300 text-gray-900 text-base rounded-[0.35rem] no-focus no-focus-visible focus:ring-2 focus:ring-blue-300 select-icon"
  >
    <option
      v-for="(time, index) in meetingTimes"
      :key="index"
      :value="time.value"
      :selected="time.value == selected"
    >
      {{ time.text }}
    </option>
  </select>
</template>

<script setup>
import { startOfDay, endOfDay, format, addMinutes } from 'date-fns'
import { computed } from 'vue'

const props = defineProps({
  selected: {
    type: String,
    required: true
  }
})

const meetingTimes = computed(() => {
  let start_of_day = startOfDay(new Date())
  let meeting_times = []
  while (start_of_day.getTime() <= endOfDay(new Date()).getTime()) {
    meeting_times.push({
      date: start_of_day,
      value: format(start_of_day, 'HH:mm:ss'),
      text: format(start_of_day, 'h:mm bbb')
    })
    start_of_day = addMinutes(start_of_day, 5)
  }

  return meeting_times
})
</script>

<style scoped>
.select-icon {
  background: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='5'%3E%3Cpath fill='%232F385B' d='M2 0L0 2h4zm0 5L0 3h4z'/%3E%3C/svg%3E")
    no-repeat right 0.75rem center/8px 10px;
}

.no-focus:focus {
  border: none;
}
.no-focus-visible:focus-visible {
  outline: none !important;
}
</style>
