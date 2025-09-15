<template>
  <div
    class="fixed z-50 bg-gray-100 dark:bg-black-800  rounded-lg shadow-2xl border border-gray-200 dark:border-gray-600 w-[350px] min-h-[600px]"
    :style="{
      left: position.x + 'px',
      top: position.y + 'px',
    }">

    <div class="bg-gradient-to-b from-blue-500 to-blue-300 text-white rounded-t-lg">
      <div>
        <div ref="draggableElement"
          class="flex items-center justify-center space-x-1 cursor-move active:cursor-grabbing">
          <Fa :icon="['fal', 'grip-dots']" class="w-10 h-5" />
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

          <button type="button" class="flex flex-col grow items-center px-3 py-2 text-sm transition-colors w-1/3"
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

    <div class="flex-1 mt-4 rounded-lg">
      <div>
        <div v-show="activeTab === 'main'" class="pl-4 pr-2">
          <Copilot :sessionableId="session.session_id" />
        </div>
        <div v-show="activeTab === 'intro'" class="space-y-4 overflow-y-auto px-4">
          <Introduction v-if="oneOnOne && session" :oneOnOne="oneOnOne" :aiInsights="[]" :oneOnOneUser="oneOnOneUser"
            :session="session" />
        </div>
        <div v-show="activeTab === 'meeting'" class="px-4">
          <MeetingFlow />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, reactive, onMounted, onUnmounted, computed, type PropType } from 'vue'

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne';
import type { Session } from '@/types/Session/Session';
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'

// relative components
import Introduction from './components/Tabs/Introduction.vue'
import Copilot from './components/Tabs/Copilot/index.vue'
import MeetingFlow from './components/Tabs/MeetingFlow/index.vue'

// Props
const props = defineProps({
  oneOnOne: {
    type: Object as PropType<OneOnOne>,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  }
});

// Emits
defineEmits<{ close: [] }>()

// Computed properties
const oneOnOneUser = computed(() => {
  return oneOnOneUserStore().entries.find((entry: OneOnOneUser) => entry.one_on_one_id === props.oneOnOne.one_on_one_id)
});

// Reactive data
const activeTab = ref('intro')
const draggableElement = ref<HTMLElement>()
const position = reactive({ x: window.innerWidth - 380, y: window.innerHeight - 660 })
const isDragging = ref(false)
const dragStart = reactive({ x: 0, y: 0 })

// Dragging functionality
const handleMouseDown = (e: MouseEvent) => {
  if (!draggableElement.value) return

  isDragging.value = true
  dragStart.x = e.clientX - position.x
  dragStart.y = e.clientY - position.y

  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('mouseup', handleMouseUp)

  e.preventDefault()
}

const handleMouseMove = (e: MouseEvent) => {
  if (!isDragging.value) return

  position.x = e.clientX - dragStart.x
  position.y = e.clientY - dragStart.y

  // Keep within viewport bounds
  const maxX = window.innerWidth - 400
  const maxY = window.innerHeight - 600

  position.x = Math.max(0, Math.min(position.x, maxX))
  position.y = Math.max(0, Math.min(position.y, maxY))
}

const handleMouseUp = () => {
  isDragging.value = false
  document.removeEventListener('mousemove', handleMouseMove)
  document.removeEventListener('mouseup', handleMouseUp)
}

onMounted(() => {
  if (draggableElement.value) {
    draggableElement.value.addEventListener('mousedown', handleMouseDown)
  }
})

onUnmounted(() => {
  if (draggableElement.value) {
    draggableElement.value.removeEventListener('mousedown', handleMouseDown)
  }
  document.removeEventListener('mousemove', handleMouseMove)
  document.removeEventListener('mouseup', handleMouseUp)
})
</script>
