<template>
  <Dropdown dontCloseOnContentClick align="center" width="[350px] dark:bg-black-700">
    <template #trigger>
      <Button class="py-[0.5rem] !text-lg border-0" color="light">
        <Fa :icon="['fal', 'timer']" class="mr-2" />
        {{ totalTimeRunString }}
      </Button>
    </template>

    <template #content="{ close }">
      <div class="w-[350px]">
        <div class="flex items-center">
          <div class="font-regular p-3 dark:text-white">Timer Set-up</div>
          <div class="ml-auto">
            <button class="p-3" @click.stop="close">
              <Fa :icon="['fal', 'close']" class="dark:text-black-400" />
            </button>
          </div>
        </div>

        <div class="p-3">
          <Select
            @change="handleChange"
            :disabled="timer?.status === TimerStatus.InProgress"
            class="col-span-1"
            v-model="form.allocated_time"
            :options="allocatedTimeOptions"
            size="sm"
          />
        </div>
        <div class="flex p-3">
          <div class="ml-auto">
            <Button @click="reset" class="mr-2" color="light">
              <Fa class="mr-2" :icon="['fal', 'rotate-left']" />
              Reset
            </Button>
            <Button
              v-if="timer?.status === TimerStatus.InProgress && timeLeft > 0"
              outline
              @click.stop="pauseTimer()"
            >
              <Fa class="mr-2" :icon="['fas', 'pause']" />
              Pause
            </Button>
            <Button
              v-else
              @click.stop="
                () => {
                  startTimer()
                  close()
                }
              "
            >
              <Fa class="mr-2" :icon="['fas', 'play']" />
              Start
            </Button>
          </div>
        </div>
      </div>
    </template>
  </Dropdown>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch } from 'vue'
import { Button, Select } from 'flowbite-vue'

// enums
import TimerPurpose from '@/enum/modules/timer/TimerPurpose'

// stores
import { timerStore } from '@/stores/timer'

// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import TimerType from '@/enum/modules/timer/TimerType'
import TimerStatus from '@/enum/modules/timer/TimerStatus'
import useTimer from '@/composables/utils/Timer/useTimer'

const props = defineProps({
  timerableId: {
    type: Number,
    required: true
  },
  timerableType: {
    type: String,
    required: true
  }
})

// states
const form = ref<Form>(
  new Form({
    timerable_id: null,
    timerable_type: null,
    type: TimerType.Countdown,
    allocated_time: '300000',
    status: null
  })
)

// computed
const allocatedTimeOptions = computed(() => [
  { value: (60000).toString(), name: '1 minute' },
  { value: (120000).toString(), name: '2 minutes' },
  { value: (180000).toString(), name: '3 minutes' },
  { value: (240000).toString(), name: '4 minutes' },
  { value: (300000).toString(), name: '5 minutes' },
  { value: (360000).toString(), name: '6 minutes' },
  { value: (420000).toString(), name: '7 minutes' },
  { value: (480000).toString(), name: '8 minutes' },
  { value: (540000).toString(), name: '9 minutes' },
  { value: (600000).toString(), name: '10 minutes' }
])
const timer = computed(() =>
  timerStore().entries.find(
    (i) =>
      i.timerable_id == props.timerableId &&
      i.timerable_type == props.timerableType &&
      i.purpose == TimerPurpose.Default
  )
)
const timeLeft = computed(() => {
  if (!timer.value) return 0
  var time_left = useTimer().getTimeLeft(timer.value)
  return time_left > 0 ? time_left : 0
})
const totalTimeRunString = computed(() => {
  if (!timer.value) return '--:--'

  return useTimer().getTimeRunString(timer.value, timeLeft.value)
})

// function
function startTimer() {
  form.value.timerable_id = props.timerableId
  form.value.timerable_type = props.timerableType
  form.value.status = TimerStatus.InProgress
  form.value.start_timestamp = new Date().getTime()

  if (!timer.value) {
    timerStore().post(form.value)
  } else {
    timerStore().patch(timer.value.timer_id, form.value, null, true)
  }
}
function pauseTimer() {
  if (timer.value) {
    form.value.time_run_in_milliseconds = useTimer().getTotalTimeRun(timer.value)
    form.value.status = TimerStatus.Paused
    timerStore().patch(timer.value?.timer_id || 0, form.value, null, true)
  }
}
function handleChange() {
  form.value.time_run_in_milliseconds = 0
}
function reset() {
  if (timer.value) {
    form.value.time_run_in_milliseconds = 0
    form.value.status = TimerStatus.Pending
    timerStore().patch(timer.value?.timer_id || 0, form.value, null, true)
  }
}

onMounted(() => {
  timerStore().listen(props.timerableId, props.timerableType)
})

watch(
  () => timer.value,
  () => {
    if (timer.value) {
      form.value.fill(timer.value)
    }
  },
  { immediate: true }
)
</script>
