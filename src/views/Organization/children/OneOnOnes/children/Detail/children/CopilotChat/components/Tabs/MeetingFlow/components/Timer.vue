<template>
  <div
    class="px-3 py-2 fixed z-50 bg-blue-400 rounded-lg shadow-2xl border border-blue-300 w-[250px] h-[180px] transition-shadow duration-200"
    :class="{
      'shadow-3xl ring-2 ring-blue-400 ring-opacity-50': isDragging,
    }" :style="{
      left: position.x + 'px',
      top: position.y + 'px',
      transform: isDragging ? 'scale(1.02)' : 'scale(1)',
      transition: isDragging ? 'none' : 'transform 0.2s ease-out, box-shadow 0.2s ease-out'
    }">

    <div ref="draggableElement" class="flex items-center justify-between rounded-t-lg mb-2" :class="{
      'cursor-move': !isDragging,
      'cursor-grabbing': isDragging
    }">
      <div class="flex items-center p-1 space-x-2 rounded-md bg-white/10">
        <Fa :icon="['fas', 'clock']" class="w-4 h-4 text-white" />
        <span class="text-white font-normal">Active Timer</span>
      </div>
      <div class="flex items-center space-x-2">
        <button type="button" @click="handleCloseTimer" class="p-1">
          <Fa :icon="['fal', 'maximize']" class="w-4 h-4 text-white" />
        </button>
      </div>
    </div>

    <div class="p-3 flex flex-col rounded-md bg-white/10">
      <div class="flex items-center space-x-2 mb-1">
        <input type="checkbox" v-model="completed" @change="handleTimerCompletion"
          :disabled="session.status !== SessionStatus.InProgress" class="w-4 h-4 text-primary border-white rounded" />
        <span class="text-white font-normal" :class="{ 'line-through': completed }">{{ macro_item.macro_name }}</span>
      </div>

      <div class="text-center">
        <div class="text-4xl font-normal mb-2" :class="isTimeExceeded ? 'text-red-500' : 'text-white'">
          {{ timer ? useTimer().getTimeRunString(timer) : '--:--' }}
        </div>
      </div>

      <div class="flex items-center justify-between">
        <div class="flex items-center">
          <span class="text-white text-sm mr-2">Target:</span>
          <div class="bg-white rounded-md px-3 py-1 text-black-800">
            <span class="text-sm font-medium">{{ defaultTimerInMinutes }} min</span>
          </div>
        </div>

        <div class="flex items-center" v-if="isAuthOneOnOneUserLeader">
          <button v-if="timer?.status === TimerStatus.InProgress" :disabled="disableButton" @click="stopTimer"
            class="bg-white text-blue-600 disabled:text-blue-600/20 px-2 py-1 rounded-md font-medium flex items-center space-x-2 hover:bg-red-500 disabled:hover:bg-white hover:text-white transition-colors">
            <Fa :icon="['fas', 'circle-stop']" class="w-4 h-4" />
            <span>Stop</span>
          </button>
          <button v-else :disabled="disableButton" @click="startTimer"
            class="bg-white text-blue-600 disabled:text-blue-600/20 px-2 py-1 rounded-md font-medium flex items-center space-x-2 hover:bg-green-500 disabled:hover:bg-white hover:text-white transition-colors">
            <Fa :icon="['fal', 'circle-play']" class="w-4 h-4" />
            <span>Resume</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch, type PropType } from 'vue'
import { useDraggable } from '@vueuse/core'

// types
import type { Timer } from '@/types/Timer/Timer'
import type { Session } from '@/types/Session/Session'
import type { MacroItem } from '@/types/Macro/MacroItem'

// stores
import { timerStore } from '@/stores/timer'
import { sessionStore } from '@/stores/session/session'

// enums
import TimerType from '@/enum/modules/timer/TimerType'
import SessionStatus from '@/enum/modules/session/SessionStatus'
import TimerStatus from '@/enum/modules/timer/TimerStatus'

// composables
import useTimer from '@/composables/utils/Timer/useTimer'

// lib
import Form from '@/lib/Form'

const props = defineProps({
  macro_item: {
    type: Object as PropType<MacroItem>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  isAuthOneOnOneUserLeader: {
    type: Boolean,
    required: true
  }
})

const completed = ref(false)
const draggableElement = ref<HTMLElement>()

const { x, y, isDragging } = useDraggable(draggableElement, {
  initialValue: {
    x: window.innerWidth - 340,
    y: window.innerHeight - 400
  },
})

const position = computed(() => {
  const elementWidth = 250
  const elementHeight = 180
  const maxX = window.innerWidth - elementWidth
  const maxY = window.innerHeight - elementHeight

  return {
    x: Math.max(0, Math.min(x.value, maxX)),
    y: Math.max(0, Math.min(y.value, maxY))
  }
})

const timer = computed<Timer | undefined>(() => {
  return timerStore().entries.find(timer =>
    timer.timerable_id == props.session.session_id
    && timer.timerable_type == 'session'
    && timer.purpose == props.macro_item.timer_purpose
    && timer.type == TimerType.Stopwatch
  )
})

const isTimeExceeded = computed(() => {
  if (!timer.value) return false
  const elapsedTime = useTimer().getTotalTimeRun(timer.value)
  return elapsedTime > props.macro_item.default_timer_in_milliseconds
})

const disableButton = computed(() => {
  return props.session.status !== SessionStatus.InProgress || completed.value === true
})

const defaultTimerInMinutes = computed(() => {
  return props.macro_item ? Math.trunc(props.macro_item?.default_timer_in_milliseconds / (60 * 1000)) : '--:--'
})

function handleCloseTimer() {
  const existingMeta = props.session.meta || {}
  const updatedMeta = {
    ...existingMeta,
    show_timer: false
  }

  const form = new Form({
    meta: updatedMeta
  })

  sessionStore().patch(props.session.session_id, form, null, true)
}

function startTimer() {
  if (props.session && props.session.status === SessionStatus.InProgress) {
    const form = new Form({
      timerable_id: props.session.session_id,
      timerable_type: 'session',

      type: TimerType.Stopwatch,
      purpose: props.macro_item.timer_purpose,
      status: TimerStatus.InProgress,

      start_timestamp: new Date().getTime(),
      allocated_time: props.macro_item?.default_timer_in_milliseconds,
    })

    if (timer.value) {
      if (timer.value.status !== TimerStatus.InProgress) {
        timerStore().patch(timer.value.timer_id, form)
      }
    } else {
      timerStore().post(form)
    }
  }
}

function stopTimer() {
  if (props.session 
    && props.session.status === SessionStatus.InProgress 
    && timer.value 
    && timer.value.status !== TimerStatus.Paused
  ) {
    const form = new Form({
      status: TimerStatus.Paused,
      time_run_in_milliseconds: useTimer().getTotalTimeRun(timer.value)
    })

    timerStore().patch(timer.value.timer_id, form, null, true)
  }
}

function handleTimerCompletion() {
  if (!props.session) return

  const existingMeta = props.session.meta || {}

  const completedMacro = {
    macro: props.macro_item.timer_purpose,
    completed: completed.value,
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

  props.session.meta = updatedMeta

  const form = new Form({
    meta: updatedMeta
  })

  sessionStore().patch(props.session.session_id, form, null, true)

  if (completed.value) {
    stopTimer()
  }
}

function initializeValues() {
  if (props.session?.meta?.completed_timers) {
    const completed_timers = props.session.meta.completed_timers
    const completedTimer = completed_timers.find(
      (completed: any) => completed.macro === props.macro_item.timer_purpose
    )

    if (completedTimer) {
      completed.value = completedTimer.completed
    }
  }
}

watch(
  () => props.session?.meta?.completed_timers,
  (completedTimers) => {
    if (completedTimers) {
      const completedTimer = completedTimers.find(
        (completed: any) => completed.macro === props.macro_item.timer_purpose
      )

      if (completedTimer) {
        completed.value = completedTimer.completed
      } else {
        completed.value = false
      }
    } else {
      completed.value = false
    }
  },
  { deep: true, immediate: true }
)

onMounted(() => {
  initializeValues()
})
</script>
