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
        <PerfectScrollbar id="calendar-scrollbar" class="!absolute h-full w-full">
          <div class="flex h-full">
            <div class="grow relative" ref="calendarItemsContainer">
              <Row
                :row-height="rowHeight"
                :filter="filter"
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
  // startOfDay,
  // endOfDay,
  format,
  // addHours,
  startOfWeek,
  endOfWeek,
  addWeeks,
  isSameMonth,
  addDays
} from 'date-fns'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'

// stores
import { scheduleStore } from '@/stores/schedule/schedule'

// relative components
import Row from './components/Row/index.vue'
import DateNavigation from '../DateNavigation.vue'
import { authStore } from '@/stores/auth'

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
const rowHeight = ref(100)
const isLoading = ref(false)
const calendarItemsContainer = ref<HTMLElement>()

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

const weeks = computed<any>(() => {
  var start_of_week = startOfWeek(scheduleStore().currentMonth, { weekStartsOn: 0 })
  var add = true
  var weeks = []

  while (add) {
    var end_of_week = endOfWeek(start_of_week, { weekStartsOn: 0 })
    weeks.push({
      start_of_week,
      end_of_week
    })

    start_of_week = addWeeks(start_of_week, 1)

    if (!isSameMonth(start_of_week, scheduleStore().currentMonth)) {
      add = false
    }
  }

  return weeks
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
      eager_loads: ['authScheduleUser'],
      date_range: {
        from: format(scheduleStore().currentDate, 'yyyy-MM-dd'),
        to: format(scheduleStore().currentDate, 'yyyy-MM-dd'),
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
    rowHeight.value = (calendarItemsContainer.value?.offsetHeight || 0)  / weeks.value.length
  })

  if (calendarItemsContainer.value) {
    resizeObserver.observe(calendarItemsContainer.value)
  }
})
onBeforeUnmount(() => {
  resizeObserver.disconnect()
})

watch(() => scheduleStore().currentMonth, () => {
  fetch()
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
