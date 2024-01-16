<template>
  <Dropdown ref="dropdown" dontCloseOnContentClick align="center" width="[350px]">
    <template #trigger>
      <button class="focus:ring-4 focus:ring-blue-200 p-2 border-l">
        <Fa :icon="['fas', 'alarm-plus']" />
      </button>
    </template>

    <template #content>
      <div class="w-[350px] p-4">
        Test
      </div>
    </template>
  </Dropdown>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue';

// enums
import TimerType from '@/enum/modules/timer/TimerType';
import TimerPurpose from '@/enum/modules/timer/TimerPurpose';

// stores
import { timerStore } from '@/stores/timer';

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'
import type { Timer } from '@/types/Timer/Timer';
import TimerStatus from '@/enum/modules/timer/TimerStatus';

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

// functions
async function submit() {
  // form.value.timerable_id = props.timerableId
  // form.value.timerable_type = props.timerableType

  // if (!timer.value)
  //   await timerStore().post(form.value)
  // else 
  //   await timerStore().patch(timer.value.timer_id, form.value)
  
  // dropdown.value?.close()
}
</script>