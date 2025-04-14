<template>
  <button v-tippy="'Stop Timer'" @click="submit" class="focus:ring-4 focus:ring-blue-200 p-2 border-l text-danger dark:border-l-gray-600">
    <Fa :icon="['fas', 'circle-stop']" />
  </button>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue';

// custom types
import type { Timer } from '@/types/Timer/Timer';

// stores
import { timerStore } from '@/stores/timer';
import TimerStatus from '@/enum/modules/timer/TimerStatus';
import BrainstormTimer from '@/configs/Timer/BrainstormTimer';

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
  // reset to detail time allocation options
  form.value.allocated_time = BrainstormTimer.time_allocation_options.find(i => i.value == props.timer.allocated_time)?.value || BrainstormTimer.time_allocation_options[0].value

  timerStore().patch(props.timer.timer_id, form.value, null, true)
}
</script>