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
        <div v-for="(item, index) in agendaItems" :key="index"
          class="flex flex-col bg-white dark:bg-black-700 border border-gray-200 dark:border-gray-600 rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow">
          <div class="flex gap-y-2">
            <div class="flex flex-col grow space-y-2">
              <div class="flex items-center space-x-2">
                <input type="checkbox" v-model="item.completed"
                  class="w-6 h-6 text-blue-600 border-gray-500 rounded focus:ring-blue-500" />
                <h3 class="font-medium text-gray-900 text-base dark:text-white">
                  {{ item.title }}
                </h3>
              </div>

              <div class="text-xl dark:text-white">
                {{ item.currentTime }}
              </div>

              <div class="flex items-center justify-between gap-2 grow">
                <div class="flex items-center space-x-2">
                  <span class="text-base dark:text-white">Target:</span>
                  <div class="flex items-center border border-gray-300 rounded-md">
                    <input type="number"
                      class="h-[30px] w-20 sm:text-[13px] text-gray-900 border border-gray-300 rounded-md no-focus-visible focus:ring-2 focus:ring-blue-300 disabled:text-slate-400 dark:text-white dark:border-gray-600 dark:bg-black-600"
                      v-model="item.targetMinutes">
                  </div>
                </div>
                <div>
                  <button type="button" @click="item.isRunning ? stopTimer(item) : startTimer(item)" :class="[
                    'px-3 py-2 rounded-md font-medium text-sm transition-all duration-200 flex items-center space-x-1 flex-shrink-0',
                    item.isRunning 
                      ? 'bg-red-600 hover:bg-red-700 text-white shadow-sm hover:shadow-md'
                      : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md'
                  ]">
                    <Fa :icon="item.isRunning ? ['fas', 'stop'] : ['fas', 'play']" class="w-3 h-3" />
                    <span class="hidden sm:inline dark:text-white">{{ item.isRunning ? 'Stop' : 'Start' }}</span>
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
import { ref, computed, onMounted, onUnmounted } from 'vue'

interface AgendaItem {
  title: string
  completed: boolean
  currentTime: string
  targetMinutes: number
  isRunning: boolean
  startTime?: number
  elapsedTime: number
}

const emit = defineEmits<{
  startTimer: [item: AgendaItem]
  stopTimer: [item: AgendaItem]
}>()



const agendaItems = ref<AgendaItem[]>([
  {
    title: 'Team Member Check-In',
    completed: false,
    currentTime: '00:03:40',
    targetMinutes: 7,
    isRunning: false,
    elapsedTime: 220000
  },
  {
    title: 'Agenda',
    completed: false,
    currentTime: '00:00:00',
    targetMinutes: 5,
    isRunning: false,
    elapsedTime: 0
  },
  {
    title: 'OKRx and Scoreboards',
    completed: false,
    currentTime: '00:00:00',
    targetMinutes: 5,
    isRunning: false,
    elapsedTime: 0
  },
  {
    title: 'Task Priority',
    completed: false,
    currentTime: '00:00:00',
    targetMinutes: 5,
    isRunning: false,
    elapsedTime: 0
  }
])

const totalMeetingTime = ref(30)
const overallTimer = ref(0)
const timerInterval = ref<ReturnType<typeof setInterval> | null>(null)

const overallTimerDisplay = computed(() => {
  const minutes = Math.floor(overallTimer.value / 60000)
  const seconds = Math.floor((overallTimer.value % 60000) / 1000)
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
})

function formatTime(milliseconds: number): string {
  const hours = Math.floor(milliseconds / 3600000)
  const minutes = Math.floor((milliseconds % 3600000) / 60000)
  const seconds = Math.floor((milliseconds % 60000) / 1000)

  if (hours > 0) {
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
}

function updateTimers() {
  const now = Date.now()

  agendaItems.value.forEach(item => {
    if (item.isRunning && item.startTime) {
      item.elapsedTime = now - item.startTime
      item.currentTime = formatTime(item.elapsedTime)
    }
  })

  const hasRunningTimer = agendaItems.value.some(item => item.isRunning)
  if (hasRunningTimer) {
    overallTimer.value += 1000
  }
}

function startTimer(item: AgendaItem) {
  agendaItems.value.forEach(otherItem => {
    if (otherItem.isRunning && otherItem !== item) {
      otherItem.isRunning = false
    }
  })
  
  item.isRunning = true
  item.startTime = Date.now()
  emit('startTimer', item)
}

function stopTimer(item: AgendaItem) {
  item.isRunning = false
  emit('stopTimer', item)
}


onMounted(() => {
  timerInterval.value = setInterval(updateTimers, 1000)
})

onUnmounted(() => {
  if (timerInterval.value) {
    clearInterval(timerInterval.value)
  }
})
</script>