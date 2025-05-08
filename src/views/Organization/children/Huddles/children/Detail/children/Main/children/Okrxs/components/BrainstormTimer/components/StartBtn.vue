<template>
  <button v-tippy="'Start Timer'" :disabled="form.busy" @click="submit" class="focus:ring-4 focus:ring-blue-200 p-2 border-l text-success dark:border-l-gray-600">
    <Spinner color="purple" v-if="form.busy" />
    <Fa v-else :icon="['fas', 'play']" />
  </button>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue';

// custom types
import type { Timer } from '@/types/Timer/Timer';

// enums
import TimerType from '@/enum/modules/timer/TimerType';
import TimerPurpose from '@/enum/modules/timer/TimerPurpose';

// stores
import { timerStore } from '@/stores/timer';
import TimerStatus from '@/enum/modules/timer/TimerStatus';
import { authStore } from '@/stores/auth';
import { Spinner } from 'flowbite-vue';

const props = defineProps({
  timerableId: {
    type: Number,
    required: true
  },
  timerableType: {
    type: String,
    required: true
  },
  timer: {
    type: Object as PropType<Timer>,
  },
})

// state
const form = ref(new Form({
  facilitator_id: null,
  timerable_id: null,
  timerable_type: null,

  type: TimerType.Countdown,
  purpose: TimerPurpose.OkrxBrainstormTimer,
  status: TimerStatus.InProgress,

  allocated_time: 420000,
  start_timestamp: null,
}))

// functions
async function submit() {
  if (props.timer) {
    form.value.update(props.timer)
  }

  form.value.status = TimerStatus.InProgress
  form.value.timerable_id = props.timerableId
  form.value.timerable_type = props.timerableType
  form.value.start_timestamp = new Date().getTime()

  if (form.value.facilitator_id) {
    form.value.facilitator_id = authStore().user_id
  }

  if (!props.timer) {
    form.value.time_run_in_milliseconds = 0
    await timerStore().post(form.value)
  }
  else {
    await timerStore().patch(props.timer.timer_id, form.value)
  }
}
</script>