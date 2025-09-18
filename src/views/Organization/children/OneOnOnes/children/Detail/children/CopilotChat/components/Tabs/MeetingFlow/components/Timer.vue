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
        <button type="button" @click="$emit('maximize')" class="p-1">
          <Fa :icon="['fal', 'maximize']" class="w-4 h-4 text-white" />
        </button>
      </div>
    </div>

    <div class="p-3 flex flex-col rounded-md bg-white/10">
      <div class="flex items-center space-x-2 mb-1">
        <input type="checkbox" :checked="false" class="w-4 h-4 text-white border-white rounded focus:ring-white" />
        <span class="text-white font-normal">{{ timerData.title }}</span>
      </div>

      <div class="text-center">
        <div class="text-4xl font-normal text-white mb-2">
          {{ formatTime(currentElapsedTime) }}
        </div>
      </div>

      <div class="flex items-center justify-between">
        <div class="flex items-center">
          <span class="text-white text-sm mr-2">Target:</span>
          <div class="bg-white rounded-md px-3 py-1 text-black-800">
            <span class="text-sm font-medium">{{ timerData.targetMinutes }} min</span>
          </div>
        </div>

        <div class="flex items-center space-x-2">
          <button v-if="timerData.isRunning" @click="$emit('stop')"
            class="bg-white text-blue-600 px-2 py-1 rounded-md font-medium flex items-center space-x-2 hover:bg-red-500 hover:text-white transition-colors">
            <Fa :icon="['fas', 'circle-stop']" class="w-4 h-4" />
            <span>Stop</span>
          </button>
          <button v-else @click="$emit('start')" 
            class="bg-white text-blue-600 px-2 py-1 rounded-md font-medium flex items-center space-x-2 hover:bg-green-500 hover:text-white transition-colors">
            <Fa :icon="['fal', 'circle-play']" class="w-4 h-4" />
            <span>Resume</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useDraggable } from '@vueuse/core'

interface TimerData {
  title: string
  targetMinutes: number
  elapsedTime: number
  isRunning: boolean
}

const props = defineProps<{
  timerData: TimerData
}>()

const emit = defineEmits<{
  maximize: []
  close: []
  stop: []
  start: []
}>()

const draggableElement = ref<HTMLElement>()
const currentElapsedTime = ref(0)
const timerInterval = ref<ReturnType<typeof setInterval> | null>(null)
const startTime = ref<number | null>(null)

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

const formatTime = (milliseconds: number): string => {
  const hours = Math.floor(milliseconds / 3600000)
  const minutes = Math.floor((milliseconds % 3600000) / 60000)
  const seconds = Math.floor((milliseconds % 60000) / 1000)

  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
}

function startTimer() {
  if (!timerInterval.value && props.timerData.isRunning) {
    startTime.value = Date.now() - currentElapsedTime.value
    timerInterval.value = setInterval(() => {
      if (startTime.value) {
        currentElapsedTime.value = Date.now() - startTime.value
      }
    }, 100)
  }
}

function stopTimer() {
  if (timerInterval.value) {
    clearInterval(timerInterval.value)
    timerInterval.value = null
  }
  emit('stop')
}

watch(() => props.timerData.isRunning, (isRunning) => {
  if (isRunning) {
    startTimer()
  } else {
    stopTimer()
  }
}, { immediate: true })

watch(() => props.timerData.elapsedTime, (newTime) => {
  currentElapsedTime.value = newTime
}, { immediate: true })

onMounted(() => {
  if (props.timerData.isRunning) {
    startTimer()
  }
})

onUnmounted(() => {
  if (timerInterval.value) {
    clearInterval(timerInterval.value)
  }
})
</script>
