<template>
  <div>
    <CallBtn v-if="!status || status !== SessionStatus.InProgress" :sessionableId="sessionableId" :sessionable-type="sessionableType" :session="currentSession"/>
    <EndBtn v-else-if="currentSession" :session="currentSession" />

    <SessionVue ref="videoRoom" v-if="status === SessionStatus.InProgress && currentSession" :key="currentSession.session_id" :role="role"
      :session="currentSession" :isDefaultEmojiHidden="isDefaultEmojiHidden" :isChatDisabled="isChatDisabled" :disableFloatingVideoFeedForUserIds="disableFloatingVideoFeedForUserIds" :isFloatingVideoFeedMinimizedIfNoVideo="isFloatingVideoFeedMinimizedIfNoVideo" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, onMounted, type PropType, onUnmounted } from 'vue'

// enums
import SessionStatus from '@/enum/modules/session/SessionStatus'

// stores
import { sessionStore } from '@/stores/session/session'
import { videoRoomStore } from '@/stores/video_room/video_room'

// common components
import SessionVue from '@/components/atomic-design/organisms/SessionControls/components/Session.vue'

// relative components
import CallBtn from './components/CallBtn.vue'
import EndBtn from './components/EndBtn.vue'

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
})

// state
const videoRoom = ref<typeof SessionVue>()

// computed
const status = computed(() => sessionStore().currentSession?.status)
const currentSession = computed(() => sessionStore().currentSession)

onMounted(() => {
  sessionStore().setMeta(null)
  sessionStore().setSessionable(props.sessionableId, props.sessionableType, props.isNotRecurring)
  sessionStore().listen(props.sessionableId, props.sessionableType)

  // listen to Video Room Creation
  videoRoomStore().listenToVideoRoomCreation(props.sessionableId, props.sessionableType)
})

onUnmounted(() => {
  sessionStore().clearSessionable()
})
</script>
