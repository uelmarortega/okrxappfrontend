<template>
  <div class="calendar flex flex-col">
    <div class="flex bg-white border-b items-center">
      <div class="grow text-center py-2">
        <DateNavigation :view="view" />
      </div>

      <div class="px-3"></div>
    </div>

    <div class="grow flex flex-col">
      <div class="flex bg-white border-b">
        <div class="border-r w-[150px]"></div>

        <div class="grow flex week-days">
          <div class="day flex items-center" v-for="day in weekDays" :key="day.name">
            <div class="p-2">
              {{ day.name }}
            </div>
            <div class="ml-auto p-1">
              <div
                :class="today.getTime() == day.date.getTime() ? 'bg-primary text-white' : ''"
                class="py-1 px-2 rounded"
              >
                {{ day.day_of_month }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="grow relative">
        <PerfectScrollbar id="calendar-scrollbar" class="!absolute h-full w-full">
          <div class="flex items-stretch">
            <div class="bg-white border-r" style="width: 150px"></div>
            <div class="grow relative" ref="calendar-items-container">
              <Row
                :time="time"
                :rowHeight="rowHeight"
                :weekDays="weekDays"
                v-for="time in times"
                :key="time.value"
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
import { startOfDay, endOfDay, format, addHours, addDays } from 'date-fns'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { onUnmounted, ref, watch, computed } from 'vue'

// store
import { dateStore } from '@/stores/schedule/date'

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

const weekDays = computed(() => {
  var days = []
  var i = 0

  while (
    addDays(dateStore().startOfWeek, i, { weekStartsOn: 0 }).getTime() <=
    dateStore().endOfWeek.getTime()
  ) {
    var date = addDays(dateStore().startOfWeek, i, { weekStartsOn: 0 })
    days.push({
      date: date,
      name: format(date, 'iiii'),
      day_of_month: format(date, 'dd')
    })
    i++
  }

  return days
})

const times = computed(() => {
  let start_of_day = startOfDay(dateStore().currentDate)
  let end_of_day = endOfDay(dateStore().currentDate)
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

const today = computed(() => {
  return startOfDay(new Date())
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
      width: calc(100% / 7);
    }
  }
}
</style>
@/stores/schedule/dateStore
