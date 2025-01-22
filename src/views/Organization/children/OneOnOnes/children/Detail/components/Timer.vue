<template>
  <div v-if="session">
    <p>
      Elapsed Time:
      <span v-if="timer" class="font-semibold">
        {{ useTimer().getTimeRunString(timer) }}
      </span>
      <span v-else class="text-gray-400">
        --:--
      </span>
    </p>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, onMounted, onUnmounted, watch, type PropType } from 'vue'

// enums
import TimerType from '@/enum/modules/timer/TimerType'
import TimerStatus from '@/enum/modules/timer/TimerStatus'
import SessionStatus from '@/enum/modules/session/SessionStatus'

// composables
import useTimer from '@/composables/utils/Timer/useTimer'

// stores
import { timerStore } from '@/stores/timer'
import { sessionStore } from '@/stores/session/session'

const props = defineProps({
  macro: {
    type: String as PropType<'check_in' | 'agendas' | 'okrxs' | 'action_items'>,
    required: true
  }
})

const session = computed(() => sessionStore().currentSession)
const timer = computed(() =>
  timerStore().entries.find(
    (i) =>
      i.timerable_id == session.value?.session_id &&
      i.timerable_type == 'session' &&
      i.purpose === props.macro &&
      i.type == TimerType.Stopwatch
  )
)

function startTimer() {
  if (session.value && session.value.status === SessionStatus.InProgress) {
    const form = new Form({
      timerable_id: session.value?.session_id,
      timerable_type: 'session',

      type: TimerType.Stopwatch,
      purpose: props.macro,
      status: TimerStatus.InProgress,

      start_timestamp: new Date().getTime(),
    })

    if (timer.value) {
      timerStore().patch(timer.value.timer_id, form, null, true)
    } else {
      form.time_run_in_milliseconds = 0
      timerStore().post(form)
    }
  }
}

function pauseTimer() {
  if (session.value && timer.value && session.value.status === SessionStatus.InProgress) {
    const form = new Form({
      status: TimerStatus.Paused,
      time_run_in_milliseconds: useTimer().getTotalTimeRun(timer.value)
    })

    timerStore().patch(timer.value.timer_id, form, null, true)
  }
}

watch(
  () => session.value?.status,
  async (status) => {
    if (status === SessionStatus.InProgress) {
      await startTimer()
    }
  }
)

onMounted(async () => await startTimer())

onUnmounted(async () => await pauseTimer())
</script>