<template>
  <div>
    <StartBtn :readonly="!isAbleToStartSession"
      v-if="status == null || status === SessionStatus.Pending || status === SessionStatus.Missed"
      :sessionableId="sessionableId" :sessionableType="sessionableType" :sessionName="sessionName"
      :isOneSessionPerDay="isOneSessionPerDay" :session="currentSession" @started="handleStarted" />
    <div v-else-if="currentSession">
      <InProgressBtn :readonly="!isAbleToStartSession" v-if="status === SessionStatus.InProgress"
        :session="currentSession" :sessionName="sessionName" />
      <StoppedBtn :readonly="!isAbleToStartSession" v-if="status === SessionStatus.Stopped" :session="currentSession"
        :sessionName="sessionName" />
      <CompletedBtn :doNotDisplayCompletedStatus="doNotDisplayCompletedStatus" :readonly="!isAbleToStartSession || isArchived"
        v-else-if="status === SessionStatus.Completed" :session="currentSession" :sessionableId="sessionableId"
        :sessionableType="sessionableType" :isOneSessionPerDay="isOneSessionPerDay" :sessionName="sessionName"
        :role="role" />
      <CancelledBtn :readonly="!isAbleToStartSession" v-else-if="status === SessionStatus.Cancelled"
        :session="currentSession" :sessionableId="sessionableId" :sessionableType="sessionableType"
        :isOneSessionPerDay="isOneSessionPerDay" :sessionName="sessionName" />
    </div>

    <SessionVue ref="videoRoom" v-if="status === SessionStatus.InProgress && currentSession"
      :key="currentSession.session_id" :role="role" :session="currentSession"
      :isDefaultEmojiHidden="isDefaultEmojiHidden" :isChatDisabled="isChatDisabled"
      :disableFloatingVideoFeedForUserIds="disableFloatingVideoFeedForUserIds"
      :isFloatingVideoFeedMinimizedIfNoVideo="isFloatingVideoFeedMinimizedIfNoVideo" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, onMounted, type PropType, onUnmounted } from 'vue'

// composables
import useHuddle from '@/composables/utils/Huddle/useHuddle'
import useOneOnOne from '@/composables/utils/OneOnOne/useOneOnOne'
import useWinWinReport from '@/composables/utils/WinWinReport/useWinWinReport'
import useRetrospective from '@/composables/utils/Retrospective/useRetrospective'

// enums
import Model from '@/enum/modules/Model'
import SessionStatus from '@/enum/modules/session/SessionStatus'

// stores
import { sessionStore } from '@/stores/session/session'
import { videoRoomStore } from '@/stores/video_room/video_room'
import { retrospectiveStore } from '@/stores/retrospective/retrospective'

// relative components
import StartBtn from './components/StartBtn.vue'
import InProgressBtn from './components/InProgressBtn.vue'
import SessionVue from './components/Session.vue'
import StoppedBtn from './components/StoppedBtn.vue'
import CompletedBtn from './components/CompletedBtn.vue'
import CancelledBtn from './components/CancelledBtn.vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective'

const props = defineProps({
  sessionableId: {
    type: Number,
    required: true
  },
  sessionableType: {
    type: String,
    required: true
  },
  role: {
    type: String,
    required: true
  },
  isNotRecurring: {
    type: Boolean
  },
  disableFloatingVideoFeedForUserIds: {
    type: Array as PropType<number[]>,
    default: () => []
  },
  isFloatingVideoFeedMinimizedIfNoVideo: {
    type: Boolean
  },
  isDefaultEmojiHidden: {
    type: Boolean
  },
  isChatDisabled: {
    type: Boolean
  },
  isOneSessionPerDay: {
    type: Boolean
  },
  sessionName: {
    type: String,
    default: ''
  },
  doNotDisplayCompletedStatus: {
    type: Boolean
  }
})

const emits = defineEmits(['started'])

// state
const videoRoom = ref<typeof SessionVue>()

// computed
const status = computed(() => sessionStore().currentSession?.status)
const currentSession = computed(() => sessionStore().currentSession)
const isAbleToStartSession = computed(() => {
  switch (props.sessionableType) {
    case Model.Huddle:
      return useHuddle().checkIfAuthCanStartSession(props.sessionableId)
    case Model.OneOnOne:
      return useOneOnOne().checkIfAuthCanStartSession(props.sessionableId)
    case Model.WinWinReport:
      return useWinWinReport().checkIfAuthCanStartSession(props.sessionableId)
    case Model.Retrospective:
      return useRetrospective().checkIfAuthCanStartSession(props.sessionableId)
    // add for each module
  }
  return true
})

const isArchived = computed(() => {
  if (props.sessionableType !== Model.Retrospective) {
    return false
  }
  
  return retrospectiveStore().entries.find((i: Retrospective) => i.retrospective_id === props.sessionableId)?.deleted_at != null
})

function handleStarted() {
  emits('started')
}

onMounted(() => {
  sessionStore().setMeta(null)
  sessionStore().setSessionable(props.sessionableId, props.sessionableType, props.isNotRecurring, props.isOneSessionPerDay)
  sessionStore().listen(props.sessionableId, props.sessionableType)

  // listen to Video Room Creation
  videoRoomStore().listenToVideoRoomCreation(props.sessionableId, props.sessionableType)
})

onUnmounted(() => {
  sessionStore().clearSessionable()
})
</script>
