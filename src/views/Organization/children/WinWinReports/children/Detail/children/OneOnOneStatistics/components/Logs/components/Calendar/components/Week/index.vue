<template>
  <div class="flex">
    <Day class="day dark:!border-gray-600" :day="day" v-for="day in days" :key="day.date.getTime()"
      :class="month.getMonth() == day.date.getMonth() ? '' : 'text-muted'" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'
import { parseISO, isSameDay } from 'date-fns'

// relative components
import Day from './components/Day.vue'

const props = defineProps({
  week: {
    type: Date,
    required: true
  },
  month: {
    type: Date,
    required: true
  },
  oneOnOneSessions: {
    type: Array,
    default: () => ([])
  },
})

const days = computed(() => {
  var days = []
  var start_date = new Date(props.week)
  for (var i = 0; i < 7; i++) {
    days.push({
      date: start_date,
      // @ts-ignore
      one_on_one_session: props.oneOnOneSessions.find(i => isSameDay(parseISO(i.session_date), start_date)),
    })

    start_date = new Date(start_date)
    start_date.setDate(start_date.getDate() + 1)
  }
  return days
})


</script>

<style lang="scss" scoped>
.day {
  width: 14.285714285714286%;
  padding: 0.5rem;
  border: 1px solid #e2e8f0;
  border-top: none;
  border-left: none;
  text-align: center;

  &:first-child {
    border-left: 1px solid #e2e8f0;
  }
}
</style>