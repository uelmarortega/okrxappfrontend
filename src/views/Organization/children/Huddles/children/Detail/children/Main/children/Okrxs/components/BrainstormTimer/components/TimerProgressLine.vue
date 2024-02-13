<template>
  <div v-if="timer && timer?.status !== TimerStatus.Pending" class="absolute left-0 bottom-0 w-full">
    <div :style="{ width: `${progress}%` }" class="h-[3px] absolute right-0 translate-y-[-50%]" :class="bgColor"></div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';

// custom types
import useTimer from '@/composables/utils/Timer/useTimer';
import { timerStore } from '@/stores/timer';
import TimerType from '@/enum/modules/timer/TimerType';
import TimerPurpose from '@/enum/modules/timer/TimerPurpose';
import TimerStatus from '@/enum/modules/timer/TimerStatus';

const props = defineProps({
  timerableId: {
    type: Number,
    required: true
  },
  timerableType: {
    type: String,
    required: true
  },
})


// computed
const timer = computed(() => timerStore().entries.find(timer => timer.timerable_id === props.timerableId && timer.type === TimerType.Countdown && timer.purpose === TimerPurpose.OkrxBrainstormTimer))
const progress = computed(() => {
  if (!timer.value) return 0

  return 100 - useTimer().getTimerProgressPercentage(timer.value)
})
const timeLeft = computed(() => {
  if (!timer.value) return 0
  var time_left = useTimer().getTimeLeft(timer.value)
  return time_left > 0 ? time_left : 0
})
const bgColor = computed(() => {
  if (!timer.value) return ''

  return useTimer().getTimerClasses(timer.value, timeLeft.value).bg_color
})
</script>