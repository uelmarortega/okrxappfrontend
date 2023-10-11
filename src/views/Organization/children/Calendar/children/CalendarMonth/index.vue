<template>
  <div class="calendar flex flex-col">
    <div class="flex bg-white border-b items-center">
      <div class="grow text-center py-2">
        <DateNavigation :view="view" />
      </div>
    </div>

    <div class="grow flex flex-col">
      <div class="flex bg-white border-b">
        <div class="grow flex week-days">
          <div class="day p-2 text-center" v-for="day in weekDays" :key="day.name">
            {{ day.name }}
          </div>
        </div>
      </div>

      <div class="grow relative">
        <PerfectScrollbar id="calendar-scrollbar" class="absolute h-full w-full">
          <div class="flex items-stretch">
            <div class="grow relative" ref="calendar-items-container">
              <Row
                :filter="filter"
                :row-height="rowHeight"
                :week="week"
                v-for="week in weeks"
                :key="week.start_date"
              />
            </div>
          </div>
        </PerfectScrollbar>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import {
  startOfDay,
  endOfDay,
  format,
  addHours,
  startOfWeek,
  endOfWeek,
  addWeeks,
  isSameMonth,
  addDays
} from 'date-fns'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { onUnmounted, ref, watch, computed } from 'vue'

// store
import { fromDateFnsStore } from '@/stores/schedule/fromDateFns'

// relative components
import Row from './components/Row/index.vue'
import DateNavigation from '../DateNavigation.vue'

const props = defineProps({
  view: {
    type: String,
    required: true
  }
})

const rowHeight = ref(100)

const currentDay = computed(() => {
  return format(fromDateFnsStore().currentDate, 'iiii')
})

const times = computed(() => {
  let start_of_day = startOfDay(fromDateFnsStore().currentDate)
  let end_of_day = endOfDay(fromDateFnsStore().currentDate)
  let meeting_times = []
  while (start_of_day.getTime() <= end_of_day.getTime()) {
    meeting_times.push({
      date: start_of_day,
      value: format(start_of_day, 'HH:mm'),
      text: format(start_of_day, 'hh:mm aaa')
    })
    start_of_day = addHours(start_of_day, 1)
  }

  return meeting_times
})

const weekDays = computed(() => {
  var days = []
  var i = 0

  while (
    addDays(fromDateFnsStore().startOfWeek, i).getTime() <= fromDateFnsStore().endOfWeek.getTime()
  ) {
    var date = addDays(fromDateFnsStore().startOfWeek, i)
    days.push({
      date: date,
      name: format(date, 'iiii'),
      day_of_month: format(date, 'dd')
    })
    i++
  }

  return days
})

const weeks = computed(() => {
  var start_of_week = startOfWeek(fromDateFnsStore().currentMonth, { weekStartsOn: 0 })
  var add = true
  var weeks = []

  while (add) {
    var end_of_week = endOfWeek(start_of_week, { weekStartsOn: 0 })
    weeks.push({
      start_of_week,
      end_of_week
    })

    start_of_week = addWeeks(start_of_week, 1)

    if (!isSameMonth(start_of_week, fromDateFnsStore().currentMonth)) {
      add = false
    }
  }

  return weeks
})
</script>

<style lang="scss" scoped>
.calendar {
  position: absolute;
  top: 0px;
  left: 0px;
  height: 100%;
  width: 100%;

  .week-days {
    height: 35.19px;
    .day {
      width: calc(100% / 7);
      border-right: 1px solid #e5ecf4;
    }
  }

  .calendar-items {
    position: absolute;
    left: 0px;
    top: 0px;
    width: 100%;
    height: 100%;
    .calendar-column {
      height: 100%;
      border-right: 1px solid #dbdbdb !important;
      width: calc(100% / 7);
    }
  }
}
</style>
