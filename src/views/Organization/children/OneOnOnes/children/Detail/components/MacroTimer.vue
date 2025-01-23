<template>
  <div class="flex items-center" v-if="session && timerPurpose">
    <div class="text-gray-400 mr-3 font-semibold">{{ macroName }}</div>
    <p v-if="timer" class="text-lg">
      {{ useTimer().getTimeRunString(timer) }}
    </p>
    <p v-else class="text-gray-400">
      --:--
    </p>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, watch, type PropType } from 'vue'
import { useRoute } from 'vue-router'

// enums
import TimerType from '@/enum/modules/timer/TimerType'
import TimerStatus from '@/enum/modules/timer/TimerStatus'
import SessionStatus from '@/enum/modules/session/SessionStatus'
import TimerPurpose from '@/enum/modules/timer/TimerPurpose'

// composables
import useTimer from '@/composables/utils/Timer/useTimer'

// stores
import { timerStore } from '@/stores/timer'

// types
import type { Session } from '@/types/Session/Session'
import type { Timer } from '@/types/Timer/Timer'

const props = defineProps({
  session: {
    type: Object as PropType<Session>
  }
})

const macros = [
  {
    route_name: 'one_on_one.check_in',
    timer_purpose: TimerPurpose.CheckIn,
    macro_name: 'Check-In',
  },
  {
    route_name: 'one_on_one.agendas',
    timer_purpose: TimerPurpose.Agenda,
    macro_name: 'Agenda',
  },
  {
    route_name: 'one_on_one.okrxs',
    timer_purpose: TimerPurpose.Okrx,
    macro_name: 'OKRx',
  },
  {
    route_name: 'one_on_one.action_items',
    timer_purpose: TimerPurpose.ActionItem,
    macro_name: 'Action Item',
  },
]

const route = useRoute()
const timerPurpose = computed(() => macros.find(macro => macro.route_name === route.name)?.timer_purpose)
const macroName = computed(() => macros.find(macro => macro.route_name === route.name)?.macro_name)

const timer = computed(() =>
  timerStore().entries.find(
    (i) =>
      i.timerable_id == props.session?.session_id &&
      i.timerable_type == 'session' &&
      i.purpose === timerPurpose.value &&
      i.type == TimerType.Stopwatch
  )
)

function startTimer() {
  if (props.session && props.session.status === SessionStatus.InProgress && timerPurpose.value) {
    const form = new Form({
      timerable_id: props.session.session_id,
      timerable_type: 'session',

      type: TimerType.Stopwatch,
      purpose: timerPurpose.value,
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

function pauseTimer(timer: Timer) {
  if (props.session && props.session.status === SessionStatus.InProgress) {
    const form = new Form({
      status: TimerStatus.Paused,
      time_run_in_milliseconds: useTimer().getTotalTimeRun(timer)
    })

    timerStore().patch(timer.timer_id, form, null, true)
  }
}

watch(
  () => props.session?.status,
  async (status) => {
    if (status === SessionStatus.InProgress) {
      await startTimer()
    }
  }
)

watch(
  () => route.name,
  (newValue, oldValue) => {
    console.log('route name new:', newValue)
    // start the timer of the current macro
    startTimer()
    
    // pause the timer of the last macro
    console.log('route name old:', oldValue)
    const prevRouteTimer = timerStore().entries.find(
      (timer) =>
        timer.timerable_id == props.session?.session_id &&
        timer.timerable_type == 'session' &&
        timer.purpose === macros.find(macro => macro.route_name === oldValue)?.timer_purpose &&
        timer.type == TimerType.Stopwatch
    )
    
    if (prevRouteTimer) {
      pauseTimer(prevRouteTimer)
    }
  }
)
</script>