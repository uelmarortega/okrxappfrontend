<template>
  <Dropdown ref="dropdown" dontCloseOnContentClick align="center" width="[350px]">
    <template #trigger>
      <button class="focus:ring-4 focus:ring-blue-200 p-2 border-l dark:border-l-gray-600">
        <Fa :icon="['fal', 'cog']" />
      </button>
    </template>

    <template #content>
      <div class="w-[350px] p-4">
        <div class="mb-1 text-gray-600 dark:text-black-400">Facilitator</div>
        <SearchSelect class="mb-1" ref="searchSelect" @selectedItem="handleFacilitatorSelected"
          @clearItem="handleUnselect" />
        <div class="text-sm text-gray-500 mb-3 dark:text-black-400">
          The facilitator and the huddle leaders have control on the timer.
        </div>
        <div class="mb-1 text-gray-600 dark:text-black-400">Timer (Countdown)</div>
        <select
          v-model="form.allocated_time"
          class="rounded disabled:text-gray-700 disabled:bg-gray-200 select-icon border text-gray-900 text-base block w-full no-focus-visible focus:ring-2 focus:ring-blue-300 dark:bg-black-600 dark:border-gray-600 dark:text-white">
          <option value="420000">7 minutes</option>
          <option value="660000">11 minutes</option>
        </select>

        <div class="mt-3 flex">
          <div class="ml-auto">
            <button class="text-gray-600 focus:ring-4 px-2 py-1 focus:ring-blue-200 mr-2 rounded dark:text-black-400">Cancel</button>
            <button @click="submit" :disabled="form.busy" class="text-white bg-primary px-2 py-1 rounded focus:ring-4 focus:ring-blue-200">
              <Spinner color="purple" v-if="form.busy" class="inline mr-2" />
              Submit
            </button>
          </div>
        </div>
      </div>
    </template>
  </Dropdown>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, watch } from 'vue';
import { Spinner } from 'flowbite-vue';

// custom types
import type { User } from '@/types/User/User';

// enums
import TimerType from '@/enum/modules/timer/TimerType';
import TimerPurpose from '@/enum/modules/timer/TimerPurpose';

// stores
import { timerStore } from '@/stores/timer';

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import SearchSelect from '@/components/atomic-design/molecules/User/SearchSelect.vue'
import { userStore } from '@/stores/user';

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
const dropdown = ref<InstanceType<typeof Dropdown>>()
const searchSelect = ref<InstanceType<typeof SearchSelect>>()
const form = ref(new Form({
  facilitator_id: null,
  timerable_id: null,
  timerable_type: null,
  
  type: TimerType.Countdown,
  purpose: TimerPurpose.OkrxBrainstormTimer,

  time_run_in_milliseconds: 0,
  allocated_time: 420000,
  start_timestamp: null,
}))

// computed
const timer = computed(() => timerStore().entries.find(timer => timer.timerable_id === props.timerableId && timer.type === TimerType.Countdown && timer.purpose === TimerPurpose.OkrxBrainstormTimer))
const facilitator = computed(() => userStore().entries.find(i => i.user_id === timer.value?.facilitator_id))

// functions
async function submit() {
  form.value.timerable_id = props.timerableId
  form.value.timerable_type = props.timerableType

  if (!timer.value)
    await timerStore().post(form.value)
  else 
    await timerStore().patch(timer.value.timer_id, form.value)
  
  dropdown.value?.close()
}
function handleFacilitatorSelected(user: User) {
  form.value.facilitator_id = user.user_id
}
function handleUnselect() {
  form.value.facilitator_id = null
}

watch(() => [facilitator.value, searchSelect.value], () => {
  if (facilitator.value) {
    form.value.facilitator_id = facilitator.value.user_id
    searchSelect.value?.select(facilitator.value)
  } else {
    form.value.facilitator_id = null
    searchSelect.value?.clear()
  }
}, { immediate: true })
</script>