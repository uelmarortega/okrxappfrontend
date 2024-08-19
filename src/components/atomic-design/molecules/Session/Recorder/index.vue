<template>
  <div class="container">

    <!-- video playback -->
    <VideoPlayback :videoUrl="session?.video_recording_url" :actionableData="actionableData"
      :actionable-type="actionableType" :session="session" :is-modal="isModal" />

    <!-- menu -->
    <div class="line-nav flex border-b relative my-5">
      <div v-for="(item, index) in navItems" :key="index" class="nav-item px-3 py-2 cursor-pointer"
        :class="view === item.view ? 'active text-primary border-b-2 border-primary' : 'text-gray-500'"
        @click="view = item.view">
        <Fa :icon="item.icon" class="text-gray-400 mr-1" :class="[{ 'text-primary': view === item.view }]" />
        {{ item.label }}
      </div>
    </div>


    <!-- transcript -->
    <Transcript :actionableData="actionableData" :actionableType="actionableType" :session="session"
      v-if="view === 'transcript'" />

  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue'

// enums
// import Model from '@/enum/modules/Model';

// types
import type { OneOnOne } from '@/types/OneOnOne/OneOnOne'
import type { WinWinReport } from '@/types/WinWinReport/WinWinReport'
import type { Huddle } from '@/types/Huddle/Huddle';
import type { Retrospective } from '@/types/Retrospective/Retrospective';
import type { ReportOut } from '@/types/ReportOut/ReportOut';
import type { Session } from '@/types/Session/Session'


// relative components
import VideoPlayback from './components/VideoPlayback.vue'
import Transcript from './components/Transcript/index.vue'

type ActionableData = OneOnOne | WinWinReport | Huddle | Retrospective | ReportOut


defineProps({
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
  },
  isModal: {
    type: Boolean
  }
})

const view = ref('transcript')
const navItems = [
  // { label: 'Summary', view: 'summary', icon: ['fas', 'sparkles'], },
  { label: 'Transcript', view: 'transcript', icon: ['fas', 'message-lines'], },
  // { label: 'Notes', view: 'notes', icon: ['fas', 'notes'], },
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