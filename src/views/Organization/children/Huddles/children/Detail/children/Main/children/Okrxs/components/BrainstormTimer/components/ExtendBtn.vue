<template>
  <Dropdown ref="dropdown" dontCloseOnContentClick align="center" width="[200px]">
    <template #trigger>
      <button v-tippy="'Extend Time'" class="focus:ring-4 focus:ring-blue-200 p-2 border-l text-success dark:border-l-gray-600">
        <Fa :icon="['fas', 'alarm-plus']" />
      </button>
    </template>

    <template #content>
      <div class="w-[200px] p-4">
        <div class="mb-1 text-gray-600">Extend Time</div>

        <button @click="submit(30000)" class="w-full border rounded p-3 mb-1">
          30 seconds
        </button>
        <button @click="submit(60000)" class="w-full border rounded p-3 mb-1">
          1 minute
        </button>
        <button @click="submit(120000)" class="w-full border rounded p-3">
          2 minute
        </button>
      </div>
    </template>
  </Dropdown>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue';

// custom types
import type { Timer } from '@/types/Timer/Timer';

// stores
import { timerStore } from '@/stores/timer';

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import TimerStatus from '@/enum/modules/timer/TimerStatus';
import useTimer from '@/composables/utils/Timer/useTimer';

const props = defineProps({
  timer: {
    type: Object as PropType<Timer>,
    required: true
  },
})

// state
const dropdown = ref<InstanceType<typeof Dropdown>>()
const form = ref(new Form({
  status: TimerStatus.InProgress,
  time_run_in_milliseconds: 0,
  allocated_time: 420000,
  start_timestamp: null,
}))

// computed
const timeRunInMilliseconds = computed(() => useTimer().getTotalTimeRun(props.timer))

// functions
async function submit(time: number) {
  form.value.time_run_in_milliseconds = timeRunInMilliseconds.value > props.timer.allocated_time ? props.timer.allocated_time : timeRunInMilliseconds.value
  form.value.allocated_time = time + props.timer.allocated_time
  form.value.start_timestamp = new Date().getTime()

  await timerStore().patch(props.timer.timer_id, form.value, null, true)

  dropdown.value?.close()
}
</script>