<template>
  <div class="grow relative flex flex-col" ref="schedulesContainer">
    <div>
      <Schedule :schedule="schedule" :day="day" v-for="schedule in displayableSchedules" :key="schedule.schedule_id" />
    </div>
    <MoreSchedule class="grow" :schedules="schedules" :displayableSchedules="displayableSchedules" :day="day"
      v-if="displayableSchedules.length < schedules.length" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { parseISO } from 'date-fns';
import { computed, onMounted, ref } from 'vue';

// composables
import useSchedule from '@/composables/utils/Schedule/useSchedule';

// stores
import { authStore } from '@/stores/auth';
import { scheduleStore } from '@/stores/schedule/schedule';

// relative components
import Schedule from './components/Schedule.vue'
import MoreSchedule from './components/MoreSchedule/index.vue'

const props = defineProps({
  day: {
    type: Date,
    required: true
  },
  filter: {
    type: Object,
    required: true
  }
})

// state
const height = ref(0)
const schedulesContainer = ref<HTMLElement>()

// computed
const schedules = computed(() => scheduleStore().entries.filter(schedule => {
  let match = useSchedule().checkIfScheduleInDate(schedule, props.day) && useSchedule().checkIfUserIsParticipant(schedule, authStore().user_id || 0)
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
}).sort((a, b) => parseISO(a.formatted_time).getTime() - parseISO(b.formatted_time).getTime()))

const schedulesDisplayLimit = computed(() => {
  var schedule_height = 27
  var allowance = 20

  return Math.floor((height.value - allowance) / schedule_height)
})
const displayableSchedules = computed(() => {
  return [...schedules.value].splice(0, schedulesDisplayLimit.value)
})

let resizeObserver: ResizeObserver
onMounted(() => {
  resizeObserver = new ResizeObserver(() => {
    height.value = schedulesContainer.value?.offsetHeight || 0
  })

  if (schedulesContainer.value) {
    height.value = schedulesContainer.value?.offsetHeight || 0
    resizeObserver.observe(schedulesContainer.value)
  }
})
</script>