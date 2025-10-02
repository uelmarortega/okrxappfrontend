<template>
  <div class="h-full flex flex-col relative">
    <div class="flex-1">
      <div class="flex items-center justify-between mb-2">
        <h2 class="text-xl font-bold text-primary">Meeting Flow</h2>
        <div class="text-blue-500 p-1 rounded-md text-sm font-medium bg-blue-100">
          {{ overallTimerDisplay }} / {{ totalMeetingTime }} min
        </div>
      </div>

      <PerfectScrollbar class="space-y-2 h-[400px]">
        <div v-for="(macro) in macros" :key="macro.macro"
          class="flex flex-col border border-gray-400 dark:border-gray-600 rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow"
          :class="macro.completed ? 'bg-green-500/20' : 'bg-white dark:bg-black-700'">
          <div class="flex gap-y-2">
            <div class="flex flex-col grow space-y-2">
              <div class="flex items-center space-x-2">
                <input v-if="isAuthOneOnOneUserLeader" type="checkbox"
                  :disabled="session.status !== SessionStatus.InProgress" :checked="macro.completed"
                  @change="handleTimerCompletion(macro, !macro.completed)"
                  class="w-6 h-6 text-green-600 dark:bg-black-700 border-gray-500 rounded focus:ring-0" />
                <h3 class="font-normal text-gray-900 text-base dark:text-white"
                  :class="{ 'line-through': macro.completed }">
                  {{ macro.macro_name }}
                </h3>
              </div>

              <div class="text-xl"
                :class="isTimeExceeded(macro) ? 'text-red-500 dark:text-red-400' : 'dark:text-white'">
                {{ getLiveElapsedTime(macro) }}
              </div>

              <div class="flex items-center justify-between gap-2 grow">
                <div class="flex items-center space-x-2">
                  <span class="text-base dark:text-white">Target:</span>
                  <div class="flex items-center border border-gray-300 rounded-md">
                    <div
                      class="bg-white h-[30px] w-14 sm:text-[13px] p-2 flex items-center border border-gray-400 rounded-md no-focus-visible dark:border-gray-600 dark:bg-black-600">
                      <p class="text-gray-900 dark:text-white">
                        {{ macro.default_timer_in_milliseconds / (60 * 1000) }} min
                      </p>
                    </div>
                  </div>
                </div>
                <div v-if="isAuthOneOnOneUserLeader">
                  <button type="button" :disabled="session.status !== SessionStatus.InProgress || macro.completed"
                    @click="isRunning(macro) ? stopTimer(macro) : selectMacro(macro)" :class="[
                      'px-3 py-2 rounded-md font-medium text-sm transition-all duration-200 flex items-center space-x-1 flex-shrink-0',
                      isRunning(macro)
                        ? 'bg-red-600 hover:bg-red-700 text-white shadow-sm hover:shadow-md disabled:bg-red-500/50'
                        : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md disabled:bg-primary/50'
                    ]">
                    <Fa :icon="isRunning(macro) ? ['fas', 'stop'] : ['fas', 'play']" class="w-3 h-3" />
                    <span class="hidden sm:inline dark:text-white">{{ isRunning(macro) ? 'Stop' : 'Start' }}</span>
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </PerfectScrollbar>
    </div>

  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, onMounted, watch, type PropType } from 'vue'

// enums
import MacroName from '@/enum/modules/macro/MacroName'
import TimerType from '@/enum/modules/timer/TimerType'
import TimerStatus from '@/enum/modules/timer/TimerStatus'
import SessionStatus from '@/enum/modules/session/SessionStatus'
import TimerPurpose from '@/enum/modules/timer/TimerPurpose'

// composables
import useTimer from '@/composables/utils/Timer/useTimer'

// lib
import Form from '@/lib/Form'

// types
import type { Session } from '@/types/Session/Session'
import type { MacroItem } from '@/types/Macro/MacroItem'

// stores
import { macrosStore } from '@/stores/macro/macros'
import { timerStore } from '@/stores/timer'
import { sessionStore } from '@/stores/session/session'


const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  isAuthOneOnOneUserLeader: {
    type: Boolean,
    required: true
  }
})

const macros = ref<MacroItem[]>([
  {
    macro: MacroName.checkin,
    macro_name: 'Team Member Check-In',
    completed: false,
    default_timer_in_milliseconds: 300000,
    elapsed_time_run_in_milliseconds: 0,
    timer_purpose: TimerPurpose.CheckIn
  },
  {
    macro: MacroName.agenda,
    macro_name: 'Agenda',
    completed: false,
    default_timer_in_milliseconds: 300000,
    elapsed_time_run_in_milliseconds: 0,
    timer_purpose: TimerPurpose.Agenda
  },
  {
    macro: MacroName.scoreboards,
    macro_name: 'OKRx and Scoreboards',
    completed: false,
    default_timer_in_milliseconds: 900000,
    elapsed_time_run_in_milliseconds: 0,
    timer_purpose: TimerPurpose.Okrx
  },
])

const overallTimerDisplay = computed(() => {
  return Math.trunc(macros.value.reduce((acc, macro) => acc + getLiveElapsedTimeInMs(macro), 0) / 60000)
})

const totalMeetingTime = computed(() => {
  return macros.value.reduce((acc, macro) => acc + macro.default_timer_in_milliseconds, 0) / 60000
})

const isTimeExceeded = computed(() => {
  return (macro: MacroItem): boolean => {
    const elapsedTime = getLiveElapsedTimeInMs(macro)
    return elapsedTime > macro.default_timer_in_milliseconds
  }
})

function isRunning(macro: MacroItem): boolean {
  const macroTimer = timerStore().entries.find(
    (i) =>
      i.timerable_id == props.session?.session_id &&
      i.timerable_type == 'session' &&
      i.purpose === macro.timer_purpose &&
      i.type == TimerType.Stopwatch
  )

  return macroTimer?.status === TimerStatus.InProgress
}

function getLiveElapsedTimeInMs(macro: MacroItem): number {
  const macroTimer = timerStore().entries.find(
    (i) =>
      i.timerable_id == props.session?.session_id &&
      i.timerable_type == 'session' &&
      i.purpose === macro.timer_purpose &&
      i.type == TimerType.Stopwatch
  )

  if (macroTimer) {
    return useTimer().getTotalTimeRun(macroTimer)
  }

  return macro.elapsed_time_run_in_milliseconds
}

function getLiveElapsedTime(macro: MacroItem): string {
  return useTimer().getTimeStringFromMilliseconds(getLiveElapsedTimeInMs(macro))
}

function selectMacro(macro: MacroItem) {
  // Stop any other running timers first
  macros.value.forEach(m => {
    if (isRunning(m) && m !== macro) {
      stopTimer(m)
    }
  })

  showTimer(macro, true)
  startTimer(macro)
}

function startTimer(macro: MacroItem) {
  if (props.session && props.session.status === SessionStatus.InProgress) {
    const macroTimer = timerStore().entries.find(
      (i) =>
        i.timerable_id == props.session?.session_id &&
        i.timerable_type == 'session' &&
        i.purpose === macro.timer_purpose &&
        i.type == TimerType.Stopwatch
    )

    const form = new Form({
      timerable_id: props.session.session_id,
      timerable_type: 'session',

      type: TimerType.Stopwatch,
      purpose: macro.timer_purpose,
      status: TimerStatus.InProgress,

      start_timestamp: new Date().getTime(),
      allocated_time: macro.default_timer_in_milliseconds,
    })

    if (macroTimer) {
      if (macroTimer.status !== TimerStatus.InProgress) {
        timerStore().patch(macroTimer.timer_id, form)
      }
    } else {
      timerStore().post(form)
    }
  }
}

function stopTimer(macro: MacroItem) {
  const timer = timerStore().entries.find(
    (i) =>
      i.timerable_id == props.session?.session_id &&
      i.timerable_type == 'session' &&
      i.purpose === macro.timer_purpose &&
      i.type == TimerType.Stopwatch
  )

  if (props.session && props.session.status === SessionStatus.InProgress && timer && timer.status !== TimerStatus.Paused) {
    const form = new Form({
      status: TimerStatus.Paused,
      time_run_in_milliseconds: getLiveElapsedTimeInMs(macro)
    })

    timerStore().patch(timer.timer_id, form, null, true)
  }
}

function handleTimerCompletion(macro_item: MacroItem, is_completed: boolean) {
  if (!props.session) return

  const existingMeta = props.session.meta || {}

  const completedMacro = {
    macro: macro_item.macro,
    completed: is_completed,
    completed_at: new Date().toISOString()
  }

  const existingCompletedMacros = existingMeta.completed_timers || []
  const mergedCompletedMacros = [...existingCompletedMacros]

  const existingIndex = mergedCompletedMacros.findIndex(
    existing => existing.macro === completedMacro.macro
  )

  if (existingIndex >= 0) {
    mergedCompletedMacros[existingIndex] = completedMacro
  } else {
    mergedCompletedMacros.push(completedMacro)
  }
  const updatedMeta = {
    ...existingMeta,
    completed_timers: mergedCompletedMacros
  }

  const form = new Form({
    meta: updatedMeta
  })

  sessionStore().patch(props.session.session_id, form, null, true)
  macro_item.completed = is_completed
  stopTimer(macro_item)
}

function initializeValues() {
  macros.value.forEach(item => {
    let macro = macrosStore().entries.find(macro => macro.name === item.macro)
    let timer = timerStore().entries.find(timer =>
      timer.timerable_id == props.session?.session_id &&
      timer.timerable_type == 'session' &&
      timer.purpose === item.timer_purpose &&
      timer.type === TimerType.Stopwatch
    )

    if (macro && macro.meta?.default_timer_in_milliseconds) {
      item.default_timer_in_milliseconds = macro.meta.default_timer_in_milliseconds
    }

    if (timer) {
      item.elapsed_time_run_in_milliseconds = timer.time_run_in_milliseconds
    }

    if (props.session?.meta?.completed_timers) {
      const completed_timers = props.session.meta.completed_timers
      const timer = completed_timers.find(
        (completed: { macro: MacroName; completed: boolean }) => completed.macro === item.macro
      )

      if (timer) {
        item.completed = timer.completed
      }
    }
  })
}

function showTimer(macro_item: MacroItem, show: boolean) {
  if (!props.session) return

  const existingMeta = props.session.meta || {}
  const updatedMeta = {
    ...existingMeta,
    macro_item: macro_item,
    show_timer: show
  }

  const form = new Form({
    meta: updatedMeta
  })

  sessionStore().patch(props.session.session_id, form, null, true)
}

watch(
  () => props.session?.meta?.completed_timers,
  (completedTimers) => {
    if (completedTimers) {
      macros.value.forEach(macro => {
        const completedTimer = completedTimers.find(
          (completed: { macro: MacroName; completed: boolean }) => completed.macro === macro.macro
        )

        macro.completed = completedTimer ? completedTimer.completed : false
      })
    } else {
      macros.value.forEach(macro => {
        macro.completed = false
      })
    }
  },
  { deep: true, immediate: true }
)

onMounted(() => {
  initializeValues()
})
</script>