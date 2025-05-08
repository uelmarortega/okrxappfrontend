<template>
  <div class="font-semibold text-gray-700 text-lg w-100 dark:text-white">{{ remainingTimeBeforeStart }}</div>
</template>
<script lang="ts" setup>
// npm dependencies
import { computed, type PropType } from 'vue';

// composables
import useTimer from '@/composables/utils/Timer/useTimer';
import useSchedule from '@/composables/utils/Schedule/useSchedule';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';

// libs
import getZonedTimeToUtc from '@/lib/Schedule/GetZonedTimeToUtc'

// stores
import { timerStore } from '@/stores/timer';


const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
})

// computed
const scheduleTime = computed(() => props.oneOnOne.schedule ? getZonedTimeToUtc(props.oneOnOne.schedule, props.oneOnOne.schedule?.start_time).getTime() : 0)
const isScheduledToday = computed(() => props.oneOnOne.schedule ? useSchedule().checkIfScheduleInDate(props.oneOnOne.schedule, timerStore().date) : null)
const remainingTimeBeforeStart = computed(() => {
  if (!isScheduledToday.value || !scheduleTime.value) {
    return '--'
  }

  const time = scheduleTime.value - timerStore().dateTime.getTime()

  if (time > 0) {
    return useTimer().getTimeStringFromMilliseconds(time)
  }

  return '--'
})
</script>