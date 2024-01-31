<template>
  <div>
    <div v-if="sessionAttendance" class="flex items-center ">
      <div v-tippy="{ content: `Allocated Presentation time`, placement: 'top' }" class="text-gray-400">{{
        allocatedMinutes }} mins</div>
      <div v-if="session?.status == SessionStatus.InProgress">
        <button @click="toggleTimer"
          class="block relative ml-2 h-[14px] w-[14px] rounded-full text-inherit focus:ring-4 focus:ring-blue-200">
          <Fa v-if="timer?.status == TimerStatus.InProgress" class="absolute-center text-danger"
            :icon="['fal', 'circle-stop']" />
          <div v-else>
            <Spinner v-if="!timer && form.busy" />
            <Fa v-else class="absolute-center" :icon="['fal', 'circle-play']" />
          </div>
        </button>
      </div>
      <div v-if="timer" class="progress-line absolute w-full h-[1px] bg-gray-300 left-0 bottom-[-5px]">
        <div :style="`width: ${progress}%`"
          :class="timer?.status == TimerStatus.InProgress ? 'bg-success' : 'bg-gray-400'"
          class="thumb absolute translate-y-[-50%] left-0 h-[2px]"></div>
      </div>
    </div>
    <div v-else v-tippy="{ content: `Allocated Presentation time`, placement: 'top' }">
      {{ allocatedTime }} {{ allocatedTime > 1 ? 'mins' : 'min' }}
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, ref } from 'vue'
import { Spinner } from 'flowbite-vue'

// types
import type { HuddleUser } from '@/types/Huddle/HuddleUser'
import type { Huddle } from '@/types/Huddle/Huddle'
import TimerType from '@/enum/modules/timer/TimerType'
import { sessionAttendanceStore } from '@/stores/session/session_attendance'
import { timerStore } from '@/stores/timer'
import TimerStatus from '@/enum/modules/timer/TimerStatus'
import TimerPurpose from '@/enum/modules/timer/TimerPurpose'
import useTimer from '@/composables/utils/Timer/useTimer'
import { sessionStore } from '@/stores/session/session'
import SessionStatus from '@/enum/modules/session/SessionStatus'
import useStopRunningTimer from '@/composables/utils/Timer/useStopRunningTimer'

const props = defineProps({
  huddleUser: {
    type: Object as PropType<HuddleUser>,
    required: true
  },
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  }
})

// computed
const session = computed(() => sessionStore().currentSession)
const allocatedMinutes = computed(
  () => props.huddleUser.report_minutes || props.huddle.default_report_minutes_per_member
)
const sessionAttendance = computed(() =>
  sessionAttendanceStore().getSessionAttendance(props.huddleUser.user_id)
)
const allocatedTimeInMilliseconds = computed(() => allocatedMinutes.value * 60 * 1000)
const timer = computed(() =>
  timerStore().entries.find(
    (i) =>
      i.timerable_id == sessionAttendance.value?.session_attendance_id &&
      i.timerable_type == 'session_attendance' &&
      i.type == TimerType.Countdown &&
      i.purpose == TimerPurpose.HuddleReporting
  )
)
const timeRun = computed(() => {
  if (timer.value) {
    return useTimer().getTotalTimeRun(timer.value)
  }
  return 0
})
const progress = computed(() => {
  const _progress = Math.floor((timeRun.value / allocatedTimeInMilliseconds.value) * 100)

  if (_progress > 100) {
    return 100
  }
  return _progress
})
const allocatedTime = computed(() => props.huddleUser.report_minutes || props.huddle.default_report_minutes_per_member)


// states
const form = ref<Form>(
  new Form({
    timerable_id: null,
    timerable_type: null,
    type: TimerType.Countdown,
    allocated_time: null,
    status: TimerStatus.InProgress,
    purpose: TimerPurpose.HuddleReporting
  })
)

// methods
async function toggleTimer() {
  form.value.timerable_id = sessionAttendance.value?.session_attendance_id
  form.value.timerable_type = 'session_attendance'
  form.value.allocated_time = allocatedTimeInMilliseconds.value

  if (timer.value?.status == TimerStatus.InProgress) {
    form.value.status = TimerStatus.Stopped
    delete form.value.start_timestamp
    form.value.time_run_in_milliseconds = useTimer().getTotalTimeRun(timer.value)
  } else {
    form.value.status = TimerStatus.InProgress
    form.value.start_timestamp = new Date().getTime()
    delete form.value.time_run_in_milliseconds
  }

  if (timer.value) {
    await timerStore().patch(timer.value.timer_id, form.value, null, true)
  } else {
    await timerStore().post(form.value)
  }

  if (timer.value?.status == TimerStatus.InProgress) {
    useStopRunningTimer().stopRunningCountdownTimer(timer.value)
  }
}
</script>
