<template>
  <div class="font-semibold text-gray-700 text-lg w-100">{{ remainingTimeBeforeStart }}</div>
</template>
<script lang="ts" setup>
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';

// libs
import getZonedTimeToUtc from '@/lib/Schedule/GetZonedTimeToUtc'
import { timerStore } from '@/stores/timer';
import useTimer from '@/composables/utils/Timer/useTimer';

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
})

// computed
const scheduleTime = computed(() => props.oneOnOne.schedule ? getZonedTimeToUtc(props.oneOnOne.schedule, props.oneOnOne.schedule?.start_time).getTime() : 0)
const remainingTimeBeforeStart = computed(() => {
  const time = scheduleTime.value - timerStore().dateTime.getTime()

  if (time > 0) {
    return useTimer().getTimeStringFromMilliseconds(time)
  }

  return '--'
})
</script>