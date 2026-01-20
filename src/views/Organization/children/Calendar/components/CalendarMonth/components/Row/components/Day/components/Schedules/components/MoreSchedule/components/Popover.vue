<template>
  <div class="grow flex flex-col">
    <Popper ref="popper" trigger="click-to-open" :referenceProps="referenceProps" placement="right-start">
      <template #trigger>
        <slot />
      </template>
      <template #default="{ close }">
        <div class="w-[300px]">
          <div class="flex items-center p-2">
            <h6 class="mb-0 font-semibold text-ellipsis overflow-hidden whitespace-nowrap dark:text-white">
              {{ title }}
            </h6>
            <div class="ml-auto flex">
              <button @click="close" class="p-2 dark:text-black-400 dark:hover:text-white">
                <Fa :icon="['fal', 'close']" />
              </button>
            </div>
          </div>
          <div class="mb-2 px-2">
            <ScheduleDetail :schedule="schedule" :day="day" v-for="schedule in hiddenSchedules"
              :key="schedule.schedule_id" />
          </div>
        </div>
      </template>
    </Popper>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue';
import { format } from 'date-fns'
// types
import type { Schedule } from '@/types/Schedule/Schedule';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';

// relative components
import ScheduleDetail from '@/views/Organization/children/Calendar/components/CalendarMonth/components/Row/components/Day/components/Schedules/components/Schedule.vue'

const props = defineProps({
  schedules: {
    type: Array as PropType<Schedule[]>,
    required: true
  },
  referenceProps: {
    type: Object,
    default: () => ({})
  },
  day: {
    type: Date,
    required: true
  },
  displayableSchedules: {
    type: Array as PropType<Schedule[]>,
    required: true
  }
})

const title = computed(() => {
  return format(props.day, 'eeee, dd MMMM yyyy')
})
const hiddenSchedules = computed(() => props.schedules.filter((schedule) => !props.displayableSchedules.includes(schedule)))
</script>