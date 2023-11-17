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
            <div class="grow relative" ref="calendarItemsContainer">
              <Row :time="time" :row-height="rowHeight" v-for="time in times" :key="time.value" />
              <CalendarItems :filter="filter" :row-height="rowHeight" :row-width="rowWidth" />
            </div>
          </div>
        </PerfectScrollbar>

        <div v-if="isLoading" class="absolute w-full h-full left-0 top-0 z-10">
          <div class="absolute-center">
            <Spinner size="10" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { startOfDay, endOfDay, format, addHours } from 'date-fns'
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import { onMounted, ref, computed, watch, onBeforeUnmount } from 'vue'

// store
import { authStore } from '@/stores/auth'
import { scheduleStore } from '@/stores/schedule/schedule'

// relative components
import Row from './components/Row/index.vue'
import CalendarItems from './components/CalendarItems/index.vue'
import DateNavigation from '../DateNavigation.vue'
import { Spinner } from 'flowbite-vue'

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

const rowHeight = ref(100)
const rowWidth = ref(0)
const rowMarginRight = 30
const currentDay = computed(() => {
  return format(scheduleStore().currentDate, 'iiii')
})
const calendarItemsContainer = ref<HTMLElement>()
const isLoading = ref(false)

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
      date: format(scheduleStore().currentDate, 'yyyy-MM-dd'),
      not_paginated: true,
      user_id: authStore().user?.user_id,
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
    rowWidth.value = (calendarItemsContainer.value?.offsetWidth || 0) - rowMarginRight
  })

  if (calendarItemsContainer.value) {
    resizeObserver.observe(calendarItemsContainer.value)
  }
})
onBeforeUnmount(() => {
  resizeObserver.disconnect()
})

watch(() => scheduleStore().currentDate, () => {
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