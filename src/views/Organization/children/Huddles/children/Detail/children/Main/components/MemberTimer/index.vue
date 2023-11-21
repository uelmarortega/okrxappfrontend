<template>
  <div v-if="timer" class="flex items-center">
    <div class="text-gray-400 mr-3 font-semibold">Member Timer</div>
    <div class="text-lg">
      <div v-if="timer" :class="textColor">
        {{ totalTimeRunString }}
      </div>
      <div v-else class="text-gray-400">--:--</div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// enums
import TimerType from '@/enum/modules/timer/TimerType'

// composables
import useTimer from '@/composables/utils/Timer/useTimer'

// stores
import { timerStore } from '@/stores/timer'
import { sessionStore } from '@/stores/session/session'
import { sessionAttendanceStore } from '@/stores/session/session_attendance'

// computed
const sessionAttendance = computed(() =>
  sessionAttendanceStore().getSessionAttendance(sessionStore().meta?.current_user_id)
)
const timer = computed(() =>
  timerStore().entries.find(
    (i) =>
      i.timerable_id == sessionAttendance.value?.session_attendance_id &&
      i.timerable_type == 'session_attendance' &&
      i.type == TimerType.Countdown
  )
)
const timeLeft = computed(() => {
  if (!timer.value) return 0

  return useTimer().getTimeLeft(timer.value)
})
const totalTimeRunString = computed(() => {
  if (!timer.value) return '--:--'

  return useTimer().getTimeRunString(timer.value, timeLeft.value)
})
const textColor = computed(() => {
  if (!timer.value) return ''

  return useTimer().getTimerClasses(timer.value, timeLeft.value).color
})

//
</script>
