<template>
  <button @click="submit" class="focus:ring-4 focus:ring-blue-200 p-2 border-l text-danger">
    <Fa :icon="['fas', 'circle-stop']" />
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
  status: TimerStatus.Pending,

  time_run_in_milliseconds: 0,
}))

// functions
async function submit() {
  timerStore().patch(props.timer.timer_id, form.value, null, true)
}
</script>