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
      <div class="!text-[10px] font-semibold !mt-2">Beta version</div>
    </div>

    <div v-if="isFetchingSession" class="pt-5 w-full">
      <LoaderPlaceholder />
    </div>

    <div v-else>
      <!-- transcript -->
      <Transcript :actionableData="actionableData" :actionableType="actionableType" :session="session"
        v-if="view === 'transcript'" />
    </div>

  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted } from 'vue'

// enums
import Model from '@/enum/modules/Model';

// stores
import { sessionStore } from '@/stores/session/session'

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
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'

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
  },
  isModal: {
    type: Boolean
  }
})


let abortController: AbortController
const isFetchingSession = ref(true)
const view = ref('transcript')
const navItems = [
  // { label: 'Summary', view: 'summary', icon: ['fas', 'sparkles'], },
  { label: 'Transcript', view: 'transcript', icon: ['fas', 'message-lines'], },
  // { label: 'Notes', view: 'notes', icon: ['fas', 'notes'], },
]


function fetchSession() {
  isFetchingSession.value = true
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()
  sessionStore()
    .get({
      params: {
        session_id: props.session.session_id,
        sessionable_id: props.actionableId,
        sessionable_type: props.actionableType,
        eager_loads: ["attendances"]
      },
      abort_controller: abortController,
      use_fetch_history: true
    })
    .finally(() => {
      isFetchingSession.value = false
    })
}

onMounted(() => {
  fetchSession()
})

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