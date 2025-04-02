<template>
  <div class="flex items-center" v-if="session && macro_details">
    <div class="text-gray-400 mr-3 font-semibold dark:text-black-400">{{ macro_details.macro_name }}</div>
    <p v-if="timer" class="text-lg dark:text-white" :class="text_color">
      {{ useTimer().getTimeRunString(timer) }}
    </p>
    <p v-else class="text-gray-400 dark:text-white">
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
import { macrosStore } from '@/stores/macro/macros'
import type { Macro } from '@/types/Macro/Macro'
import MacroName from '@/enum/modules/macro/MacroName'

const props = defineProps({
  session: {
    type: Object as PropType<Session>
  }
})

const macros = [
  {
    macro: MacroName.checkin,
    route_name: 'one_on_one.check_in',
    timer_purpose: TimerPurpose.CheckIn,
    macro_name: 'Check-In',
    default_timer_in_milliseconds: 300000,
  },
  {
    macro: MacroName.agenda,
    route_name: 'one_on_one.agendas',
    timer_purpose: TimerPurpose.Agenda,
    macro_name: 'Agenda',
    default_timer_in_milliseconds: 300000,
  },
  {
    macro: MacroName.scoreboards,
    route_name: 'one_on_one.okrxs',
    timer_purpose: TimerPurpose.Okrx,
    macro_name: 'OKRx',
    default_timer_in_milliseconds: 900000,
  },
  {
    macro: MacroName.action_items,
    route_name: 'one_on_one.action_items',
    timer_purpose: TimerPurpose.ActionItem,
    macro_name: 'Action Item',
    default_timer_in_milliseconds: 300000,
  },
]

const route = useRoute()
const macro_details = computed(() => macros.find(macro => macro.route_name === route.name))

const timer = computed(() =>
  timerStore().entries.find(
    (i) =>
      i.timerable_id == props.session?.session_id &&
      i.timerable_type == 'session' &&
      i.purpose === macro_details.value?.timer_purpose &&
      i.type == TimerType.Stopwatch
  )
)

const text_color = computed(() => {
  if (!timer.value) return 'text-gray-800'

  const progress = (useTimer().getTotalTimeRun(timer.value) / timer.value.allocated_time) * 100

  if (progress > 100) {
    return 'text-red-500'
  } else if (progress >= 80) {
    return 'text-yellow-300'
  } else {
    return 'text-gray-800'
  }
})

const macro = computed(() => {
  if (!macro_details.value) return null

  return macrosStore().entries.find((macro: Macro) => {
    return macro_details.value ? macro.name === macro_details.value.macro : null
  })
})

function startTimer() {
  if (props.session && props.session.status === SessionStatus.InProgress && macro_details.value?.timer_purpose) {

    const form = new Form({
      timerable_id: props.session.session_id,
      timerable_type: 'session',

      type: TimerType.Stopwatch,
      purpose: macro_details.value.timer_purpose,
      status: TimerStatus.InProgress,

      start_timestamp: new Date().getTime(),
    })

    if (timer.value) {
      if (timer.value.status !== TimerStatus.InProgress) {
        timerStore().patch(timer.value.timer_id, form)
      }
    } else {
      if (macro.value?.meta?.default_timer_in_minutes) {
        form.allocated_time = macro.value.meta.default_timer_in_minutes * 60 * 1000
      } else {
        form.allocated_time = macro_details.value?.default_timer_in_milliseconds ?? null
      }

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
  (status) => {
    if (status === SessionStatus.InProgress) {
      startTimer()
    }
  }
)

watch(
  () => route.name,
  (currentMacro, prevMacro) => {
    // start the timer of the current macro
    startTimer()

    // pause the timer of the last macro
    const prevRouteTimer = timerStore().entries.find(
      (timer) =>
        timer.timerable_id == props.session?.session_id &&
        timer.timerable_type == 'session' &&
        timer.purpose === macros.find(macro => macro.route_name === prevMacro)?.timer_purpose &&
        timer.type == TimerType.Stopwatch
    )

    if (prevRouteTimer) {
      pauseTimer(prevRouteTimer)
    }
  }
)
</script>