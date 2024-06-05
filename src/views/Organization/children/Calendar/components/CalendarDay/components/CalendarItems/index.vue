<template>
  <div>
    <CalendarItem :schedule="schedule" :date="currentDate" v-for="schedule in positionedSchedules"
      :key="schedule.schedule_id + '-' + currentDate.getTime()" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';

// composables
import useSchedule from '@/composables/utils/Schedule/useSchedule';
import useSchedulePosition from '@/composables/utils/Schedule/useSchedulePosition';

// stores
import { scheduleStore } from '@/stores/schedule/schedule';

// types
import type { Schedule } from '@/types/Schedule/Schedule';

// relative components
import CalendarItem from './components/CalendarItem/index.vue';
import { authStore } from '@/stores/auth';


const props = defineProps({
  rowWidth: {
    type: Number,
    default: 100
  },
  filter: {
    type: Object,
    required: true
  },
  date: {
    type: Date,
    required: false
  }
})

// computed
const currentDate = computed(() => props.date || scheduleStore().currentDate)
const schedules = computed(() => scheduleStore().entries.filter((schedule) => {
  let match = useSchedule().checkIfScheduleInDate(schedule, currentDate.value) && useSchedule().checkIfUserIsParticipant(schedule, authStore().user_id || 0)
  switch (schedule.scheduleable_type) {
    case 'huddle':
      match = match && props.filter.showHuddles
      break
    case 'one_on_one':
      match = match && props.filter.showOneOnOnes
      break
    case 'retrospective':
      match = match && props.filter.showRetrospectives
      break
    case 'win_win_report':
      match = match && props.filter.showWinWinReports
      break
    case 'report_out':
      match = match && props.filter.showReportOuts
      break
  }

  return match
}))
const positionedSchedules = computed<Schedule[]>(() => {
  return useSchedulePosition().positionedSchedules(schedules.value, props.rowWidth)
})


</script>