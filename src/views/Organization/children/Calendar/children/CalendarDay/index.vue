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
            <div class="grow relative" ref="calendar-items-container">
              <Row :time="time" :row-height="rowHeight" v-for="time in times" :key="time.value" />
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
