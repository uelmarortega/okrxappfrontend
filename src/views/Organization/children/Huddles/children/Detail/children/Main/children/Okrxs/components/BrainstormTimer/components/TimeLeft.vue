<template>
  <div v-if="timer && timer?.status !== TimerStatus.Pending" class="text-lg flex items-center dark:text-black-400">
    <div class="text-gray-500 mr-2 dark:text-black-400">
      Timer:
    </div>
    <div :class="textColor" v-tippy="'Time Left'">
      {{ totalTimeRunString }}
    </div>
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
const timeLeft = computed(() => {
  if (!timer.value) return 0
  var time_left = useTimer().getTimeLeft(timer.value)
  return time_left > 0 ? time_left : 0
})
const totalTimeRunString = computed(() => {
  if (!timer.value) return '--:--'

  return useTimer().getTimeRunString(timer.value, timeLeft.value)
})
const textColor = computed(() => {
  if (!timer.value) return ''

  return useTimer().getTimerClasses(timer.value, timeLeft.value).color
})
</script>