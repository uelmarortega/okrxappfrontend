<template>
  <div class="calendar-row border-b flex" :style="{ height: rowHeight + 'px' }">
    <Day class="day" :filter="filter" :day="day" v-for="day in days" :key="day.getTime()" />
  </div>
</template>

<script setup lang="ts">
// relative components
import { computed } from 'vue';
import Day from './components/Day/index.vue'
import { addDays, isSameWeek } from 'date-fns';

const props = defineProps({
  week: {
    type: Object,
    required: true
  },
  rowHeight: {
    type: Number,
    default: 100
  },
  filter: {
    type: Object,
    required: true
  }
})

// computed
const days = computed(() => {
  const days = []
  let add = true
  let start_of_week = props.week.start_of_week

  while (add) {
    days.push(start_of_week)
    start_of_week = addDays(start_of_week, 1)

    if (!isSameWeek(props.week.start_of_week, start_of_week)) {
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
