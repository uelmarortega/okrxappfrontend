<template>
  <div class="grow flex flex-col">
    <div class="flex bg-white border-b dark:bg-black-700 dark:border-b-gray-600">
      <div class="border-r w-[150px] dark:!border-r-gray-600"></div>

      <div class="grow flex week-days dark:text-white">
        <div class="day flex items-center dark:!border-r-gray-600" v-for="day in weekDays" :key="day.name">
          <div class="p-2">
            {{ day.name }}
          </div>
          <div class="ml-auto p-1">
            <div :class="today.getTime() == day.date.getTime() ? 'bg-primary text-white' : ''"
              class="py-1 px-2 rounded">
              {{ day.day_of_month }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="grow relative">
      <PerfectScrollbar id="calendar-scrollbar" class="!absolute h-full w-full">
        <div class="flex items-stretch">
          <div class="bg-white border-r dark:bg-black-700 dark:border-r-gray-600" style="width: 150px"></div>
          <div class="grow relative" ref="calendarItemsContainer">
            <div class="flex calendar-items">
              <div class="calendar-column relative" v-for="day in weekDays" :key="day.name">
                <CalendarItems :date="day.date" :filter="filter" :rowWidth="columnWidth - rowMarginRight" />
              </div>
            </div>
            <Row :time="time" :rowHeight="rowHeight" :weekDays="weekDays" v-for="time in times" :key="time.value" />

            <CurrentHourIndicator :startOfWeek="scheduleStore().startOfWeek" :endOfWeek="scheduleStore().endOfWeek"
              :rowWidth="rowWidth" :rowHeight="rowHeight" />
          </div>
        </div>
      </PerfectScrollbar>

      <div v-if="isLoading" class="absolute w-full h-full left-0 top-0 z-10">
        <div class="absolute-center">
          <Spinner color="purple" size="10" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { startOfDay, endOfDay, format, addHours, addDays } from 'date-fns'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { ref, computed, onMounted, watch, onBeforeUnmount } from 'vue'

// store
import { scheduleStore } from '@/stores/schedule/schedule'
import { authStore } from '@/stores/auth'

// relative components
import Row from './components/Row/index.vue'
import CalendarItems from '../CalendarDay/components/CalendarItems/index.vue'
import CurrentHourIndicator from './components/CurrentHourIndicator.vue'
import { Spinner } from 'flowbite-vue'
import { timerStore } from '@/stores/timer'

defineProps({
  view: {
    type: String,
    required: true
  },
  filter: {
    type: Object,
    required: true
  },
})

// state
const rowHeight = 100
const rowWidth = ref(0)
const rowMarginRight = 20
const calendarItemsContainer = ref<HTMLElement>()
const columnWidth = ref()
const isLoading = ref(false)

const weekDays = computed(() => {
  var days = []
  var i = 0

  while (addDays(scheduleStore().startOfWeek, i).getTime() <= scheduleStore().endOfWeek.getTime()) {
    var date = addDays(scheduleStore().startOfWeek, i)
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
  let start_of_day = startOfDay(scheduleStore().currentDate)
  let end_of_day = endOfDay(scheduleStore().currentDate)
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
  return startOfDay(timerStore().date)
})

// methods
let abortController: AbortController
function fetch() {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()
  isLoading.value = true
  scheduleStore().get({
    params: {
      eager_loads: ['authScheduleUser', 'scheduleable.latestSession'],
      date_range: {
        from: format(scheduleStore().startOfWeek, 'yyyy-MM-dd'),
        to: format(scheduleStore().endOfWeek, 'yyyy-MM-dd'),
      },
      not_paginated: true,
      user_id: authStore().user?.user_id
    },
    use_fetch_history: true,
    abort_controller: abortController
  })
    .then(() => {
      isLoading.value = false
    })
}
let resizeObserver: ResizeObserver
onMounted(() => {
  fetch()

  resizeObserver = new ResizeObserver(() => {
    rowWidth.value = calendarItemsContainer.value?.offsetWidth || 0
    columnWidth.value = rowWidth.value / 7

    console.log(rowWidth.value)
  })

  if (calendarItemsContainer.value) {
    resizeObserver.observe(calendarItemsContainer.value)
  }
})
onBeforeUnmount(() => {
  resizeObserver.disconnect()
})

watch(() => scheduleStore().startOfWeek, () => {
  fetch()
})
</script>

<style lang="scss" scoped>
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
</style>
