<template>
  <button v-tippy="'Pause Timer'" @click="submit" class="focus:ring-4 focus:ring-blue-200 p-2 border-l dark:border-l-gray-600">
    <Fa :icon="['fas', 'pause']" />
  </button>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue';

// stores
import { timerStore } from '@/stores/timer';
import TimerStatus from '@/enum/modules/timer/TimerStatus';
import type { Timer } from '@/types/Timer/Timer';
import useTimer from '@/composables/utils/Timer/useTimer';

const props = defineProps({
  timer: {
    type: Object as PropType<Timer>,
    required: true
  },
})

// state
const form = ref(new Form({
  status: TimerStatus.Paused,

  time_run_in_milliseconds: 0,
}))

// functions
async function submit() {
  form.value.time_run_in_milliseconds = useTimer().getTotalTimeRun(props.timer)
  timerStore().patch(props.timer.timer_id, form.value, null, true)
}
</script>