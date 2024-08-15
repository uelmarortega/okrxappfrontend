<template>
  <div class="container">

    <!-- video playback -->
    <VideoPlayback :videoUrl="session?.video_recording_url" :actionableData="actionableData" />

    <!-- menu -->

    <div class="line-nav flex border-b relative my-5">
      <div class="flex items-center nav-item px-3 py-2 cursor-pointer"
        :class="view === 'summary' ? 'active text-primary' : 'text-gray-500'" @click="view = 'summary'">
        <AiHelpIcon :class="{ 'primary': view === 'summary' }" class="mr-1" />
        Summary
        <span v-if="view === 'summary'" class="border-indicator bg-primary"></span>
      </div>
      <div class="flex items-center nav-item px-3 py-2 cursor-pointer"
        :class="view === 'transcript' ? 'active text-primary' : 'text-gray-500'" @click="view = 'transcript'">

        <Fa :icon="['fas', 'message-lines']" class="text-gray-400 mr-1"
          :class="[{ 'text-primary': view === 'transcript' }]" />
        Transcript
        <span v-if="view === 'transcript'" class="border-indicator bg-primary"></span>
      </div>
      <div class="flex items-center nav-item px-3 py-2 cursor-pointer"
        :class="view === 'notes' ? 'active text-primary' : 'text-gray-500'" @click="view = 'notes'">

        <Fa :icon="['fas', 'notes']" class="text-gray-400 mr-1" :class="[{ 'text-primary': view === 'notes' }]" />
        Notes
        <span v-if="view === 'notes'" class="border-indicator bg-primary"></span>
      </div>
    </div>

    <!-- transcript -->
    <Transcript :actionableData="actionableData" :session="session" v-if="view === 'transcript'" />

  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted, nextTick } from 'vue'

// enums
import Model from '@/enum/modules/Model';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import type { Huddle } from '@/types/Huddle/Huddle';
import type { Retrospective } from '@/types/Retrospective/Retrospective';
import type { ReportOut } from '@/types/ReportOut/ReportOut';
import type { Session } from '@/types/Session/Session'

// common components
import AiHelpIcon from '@/components/atomic-design/atoms/icons/AI/AiHelp.vue'

// relative components
import VideoPlayback from './components/VideoPlayback.vue'
import Transcript from './components/Transcript/index.vue'

type ActionableData = OneOnOne | WinWinReport | Huddle | Retrospective | ReportOut


const props = defineProps({
  actionableData: {
    type: Object as PropType<ActionableData>,
  },
  actionableId: {
    type: Number,
    required: true
  },
  actionableType: {
    type: String,
    required: true
  },
  session: {
    type: Object as PropType<Session>,
    required: true
  }
})

const view = ref('transcript')
const navItems = [
  { label: 'Summary', view: 'summary', icon: ['fas', 'user-group'], },
  { label: 'Transcript', view: 'transcript', icon: ['fas', 'comment'], },
  { label: 'Notes', view: 'notes', icon: ['fal', 'pen-to-square'], },
]




</script>

<style lang="scss" scoped>
.nav-item {
  position: relative;
  padding-bottom: 0.5rem;
  /* Adjust this value as needed */
}

.border-indicator {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
}
</style>