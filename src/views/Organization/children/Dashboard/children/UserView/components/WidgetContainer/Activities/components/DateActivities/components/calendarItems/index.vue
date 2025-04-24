<template>
  <div>
    <div
      class="border bg-white w-full rounded mb-2 hover:shadow-md cursor-pointer dark:bg-black-900 dark:text-white dark:border-gray-600"
      v-for="(schedule, index) in positionedSchedules" :key="index">
      <CalendarItem :date="date" :schedule="schedule" :key="schedule.schedule_id + '-' + date.getTime()" :view="view" />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'
import { parseISO } from 'date-fns'

// types
import type { Schedule } from '@/types/Schedule/Schedule';

// store
import { scheduleStore } from '@/stores/schedule/schedule'
import { authStore } from '@/stores/auth';

// composables
import useSchedulePosition from '@/composables/utils/Schedule/useSchedulePosition';
import useSchedule from '@/composables/utils/Schedule/useSchedule';


import CalendarItem from './components/calendarItem.vue';

const props = defineProps({
  date: {
    type: Date,
    required: true
  },
  view: {
    type: String,
    required: true
  }
})


const schedules = computed(() => scheduleStore().entries.filter(schedule => {
  let match = useSchedule().checkIfScheduleInDate(schedule, props.date) && useSchedule().checkIfUserIsParticipant(schedule, authStore().user_id || 0)
  switch (schedule.scheduleable_type) {
    case 'huddle':
      match
      break
    case 'one_on_one':
      match
      break
    case 'retrospective':
      match
      break
    case 'win_win_report':
      match
      break
    case 'report_out':
      match
      break
  }

  return match
}).sort((a, b) => parseISO(a.formatted_time).getTime() - parseISO(b.formatted_time).getTime()))


const positionedSchedules = computed<Schedule[]>(() => {
  return useSchedulePosition().positionedSchedules(schedules.value, 0)
})

</script>