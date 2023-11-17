<template>
  <div class="calendar flex flex-col">
    <div class="flex bg-white border-b items-center">
      <div class="grow text-center py-2">
        <DateNavigation :view="view" />
      </div>
    </div>

    <div class="grow flex flex-col">
      <div class="flex bg-white border-b">
        <div class="border-r w-[150px]"></div>
        <div class="grow p-2">{{ currentDay }}</div>
      </div>

      <div class="grow relative">
        <PerfectScrollbar id="calendar-scrollbar" class="!absolute h-full w-full">
          <div class="flex items-stretch">
            <div class="bg-white border-r" style="width: 150px"></div>
            <div class="grow relative" ref="createItemsContainer">
              <Row :time="time" :row-height="rowHeight" v-for="time in times" :key="time.value" />
              <CalendarItems :filter="filter" :row-height="rowHeight" :row-width="rowWidth" />
            </div>
          </div>
        </PerfectScrollbar>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { startOfDay, endOfDay, format, addHours } from 'date-fns'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { onMounted, ref, watch, computed, nextTick } from 'vue'

// store
import { authStore } from '@/stores/auth'
import { dateStore } from '@/stores/schedule/date'
import { scheduleStore } from '@/stores/schedule/schedule'

// relative components
import Row from './components/Row/index.vue'
import CalendarItems from './components/CalendarItems/index.vue'
import DateNavigation from '../DateNavigation.vue'

defineProps({
  view: {
    type: String,
    required: true
  },
  filter: {
    type: Object,
    required: true
  }
})

const isLoading = ref(false)



const calendarItemsContainer: any = ref(null)
const rowHeight = ref(100)
const rowWidth = ref(null)
const resizeObserver = ref(null)
const rowMarginRight = ref(30)
const currentDay = computed(() => {
  return format(dateStore().currentDate, 'iiii')
})

const fetchHistory = computed(() => {
  return scheduleStore().fetch_histories.find(i => i.schedule == format(dateStore().currentDate, 'yyyy-MM-dd') && i.user_id == authStore().user?.user_id)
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

function fetch() {
  // if (!fetchHistory) {
  return new Promise((resolve, reject) => {
    isLoading.value = true
    scheduleStore().get({
      params: {
        eager_loads: ['authScheduleUser'],
        date: format(dateStore().currentDate, 'yyyy-MM-dd'),
        not_paginated: true,
        user_id: authStore().user?.user_id,
      },
      use_fetch_history: true
    })
      .then(() => {
        isLoading.value = false
      })
  })
  // }

}

onMounted(() => {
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
}
</style>
@/stores/schedule/dateStore
