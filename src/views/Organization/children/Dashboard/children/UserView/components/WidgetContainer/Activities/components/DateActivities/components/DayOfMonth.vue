<template>
  <div class="calendar-column relative" v-for="day in days" :key="day.getTime()">
    <CalendarItems :date="day" :view="view" />
  </div>
</template>

<script setup lang="ts">
// relative components
import { computed } from 'vue';
import { addDays, endOfMonth } from 'date-fns';

import CalendarItems from './calendarItems/index.vue'

const props = defineProps({
  week: {
    type: Object,
    required: true
  },
  view: {
    type: String,
    required: true
  }
})

// computed
const days = computed(() => {
  const days = []
  let add = true
  let start_of_week = props.week.start_of_week
  const end_of_month = endOfMonth(start_of_week)

  while (add && start_of_week <= end_of_month) {
    days.push(start_of_week)
    start_of_week = addDays(start_of_week, 1)

    // Check if the start of the next day exceeds the end of the month
    if (start_of_week > end_of_month) {
      add = false
    }
  }

  return days
})
</script>

<style lang="scss" scoped>
.calendar-row {
  position: relative;
  min-height: 100px;
  border-color: #dbdbdb !important;

  .day {
    width: calc(100% / 7);
    border-right: 1px solid #dbdbdb !important;

    &:last-child {
      border-right: none;
    }
  }
}
</style>
