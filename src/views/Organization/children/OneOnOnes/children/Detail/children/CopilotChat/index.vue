<template>
  <div
    class="fixed z-50 bg-gray-100 dark:bg-black-800 rounded-lg shadow-2xl border border-gray-200 dark:border-gray-600 w-[350px] min-h-[600px] transition-shadow duration-200"
    :class="{
      'shadow-3xl ring-2 ring-blue-400 ring-opacity-50': isDragging,
    }" :style="{
      left: position.x + 'px',
      top: position.y + 'px',
      transform: isDragging ? 'scale(1.02)' : 'scale(1)',
      transition: isDragging ? 'none' : 'transform 0.2s ease-out, box-shadow 0.2s ease-out'
    }">

    <div class="bg-gradient-to-b from-blue-500 to-blue-300 text-white rounded-t-lg">
      <div>
        <div ref="draggableElement" class="flex items-center justify-center space-x-1 select-none" :class="{
          'bg-blue-400/20': isDragging,
          'hover:bg-blue-400/10': !isDragging,
          'cursor-move': !isDragging,
          'cursor-grabbing': isDragging
        }" role="button" tabindex="0"
          :aria-label="isDragging ? 'Dragging Co-Pilot window' : 'Drag to move Co-Pilot window'">
          <Fa :icon="['fal', 'grip-dots']" class="w-10 h-5 transition-colors duration-200"
            :class="{ 'text-blue-200': isDragging }" />
          <span class="sr-only">Drag handle - Use arrow keys to move window</span>
        </div>
        <div class="flex items-center justify-between px-4 py-2">
          <div class="flex items-center space-x-3">
            <div class="flex items-center justify-center">
              <Fa :icon="['fas', 'sparkles']" class="w-5 h-5" />
            </div>
            <span class="font-normal text-lg">Co-Pilot</span>
          </div>
          <button @click="$emit('close')" class="flex items-center justify-center rounded transition-colors">
            <Fa class="w-5 h-5" :icon="['fal', 'xmark']" />
          </button>
        </div>
      </div>

      <div class="py-2 px-4">
        <div class="flex w-full bg-blue-600/50 rounded-lg">
          <button type="button" class="flex flex-col grow items-center px-3 py-2 text-sm transition-colors w-1/3"
            :class="activeTab === 'main' ? 'bg-white text-blue-700 rounded-lg' : 'text-white rounded-l-lg'"
            @click="activeTab = 'main'">
            <Fa class="w-4 h-4 mb-1" :icon="['fas', 'comment']" />
            <span>Main</span>
          </button>

          <button v-if="isAuthCanViewMeetingFlow" type="button"
            class="flex flex-col grow items-center px-3 py-2 text-sm transition-colors w-1/3"
            :class="activeTab === 'intro' ? 'bg-white text-blue-700 rounded-lg' : 'text-white rounded-lg'"
            @click="activeTab = 'intro'">
            <Fa class="w-4 h-4 mb-1" :icon="['fas', 'star']" />
            <span>Intro</span>
          </button>

          <button type="button" class="flex flex-col grow items-center px-3 py-2 text-sm transition-colors w-1/3"
            :class="activeTab === 'meeting' ? 'bg-white text-blue-700 rounded-lg' : 'text-white rounded-r-lg'"
            @click="activeTab = 'meeting'">
            <Fa class="w-4 h-4 mb-1" :icon="['fas', 'clock']" />
            <span>Meeting Flow</span>
          </button>
        </div>
      </div>
    </div>

    <div class="flex-1 mt-4 rounded-lg px-4">
      <div>
        <div v-show="activeTab === 'main'">
          <Copilot :sessionableId="session.session_id" />
        </div>
        <div v-show="activeTab === 'intro'" class="space-y-4 overflow-y-auto">
          <Introduction v-if="oneOnOne && session" :oneOnOne="oneOnOne" :aiInsights="[]" :session="session" />
        </div>
        <div v-show="activeTab === 'meeting'">
          <MeetingFlow @start-timer="handleStartTimer" @stop-timer="handleStopTimer" :session="session" :isAuthOneOnOneUserLeader="isAuthCanViewMeetingFlow" />
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType } from 'vue'
import { useDraggable } from '@vueuse/core'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { Session } from '@/types/Session/Session'
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// enums
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole'

// relative components
import Introduction from './components/Tabs/Introduction.vue'
import Copilot from './components/Tabs/Copilot/index.vue'
import MeetingFlow from './components/Tabs/MeetingFlow/index.vue'

const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  authOneOnOneUser: {
    type: Object as PropType<OneOnOneUser>,
    required: true
  }
});

const emit = defineEmits<{
  close: []
  startTimer: [item: any]
  stopTimer: [item: any]
}>()

const isAuthCanViewMeetingFlow = computed(() => props.authOneOnOneUser.role === OneOnOneUserRole.Leader)
const activeTab = ref(isAuthCanViewMeetingFlow.value ? 'intro' : 'main')
const draggableElement = ref<HTMLElement>()

const { x, y, isDragging } = useDraggable(draggableElement, {
  initialValue: {
    x: window.innerWidth - 380,
    y: window.innerHeight - 660
  },
})

const position = computed(() => {
  const elementWidth = 350
  const elementHeight = 600
  const maxX = window.innerWidth - elementWidth
  const maxY = window.innerHeight - elementHeight

  return {
    x: Math.max(0, Math.min(x.value, maxX)),
    y: Math.max(0, Math.min(y.value, maxY))
  }
})

const handleStartTimer = (item: any) => {
  emit('startTimer', item)
}

const handleStopTimer = (item: any) => {
  emit('stopTimer', item)
}
</script>
