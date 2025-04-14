<template>
  <button :disabled="form.busy" v-if="timer && timer?.status != TimerStatus.Pending" @click="submit" v-tippy="'Redo'" class="focus:ring-4 focus:ring-blue-200 p-2 border-l text-gray-500 hover:text-primary dark:border-l-gray-600 dark:text-black-400 dark:hover:text-white">
    <Spinner color="purple" v-if="form.busy" />
    <Fa v-else :icon="['fal', 'rotate-left']" />
  </button>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue';
import { Spinner } from 'flowbite-vue';

// stores
import { timerStore } from '@/stores/timer';

// enums
import TimerStatus from '@/enum/modules/timer/TimerStatus';
import TimerType from '@/enum/modules/timer/TimerType';
import TimerPurpose from '@/enum/modules/timer/TimerPurpose';

// configs
import BrainstormTimer from '@/configs/Timer/BrainstormTimer';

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

// state
const form = ref(new Form({
  status: TimerStatus.InProgress,

  time_run_in_milliseconds: 0,
}))

// computed
const timer = computed(() => timerStore().entries.find(timer => timer.timerable_id === props.timerableId && timer.type === TimerType.Countdown && timer.purpose === TimerPurpose.OkrxBrainstormTimer))

// functions
async function submit() {
  // reset to detail time allocation options
  form.value.allocated_time = BrainstormTimer.time_allocation_options.find(i => i.value == timer.value?.allocated_time)?.value || BrainstormTimer.time_allocation_options[0].value
  form.value.start_timestamp = new Date().getTime()

  timerStore().patch(timer.value?.timer_id || 0, form.value, null, true)
}
</script>