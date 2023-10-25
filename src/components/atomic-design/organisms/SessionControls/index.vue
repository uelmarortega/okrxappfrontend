<template>
  <div>
    <StartBtn v-if="status == null" :sessionableId="sessionableId" :sessionableType="sessionableType"/>
    <div v-else-if="useSessionComposable.currentSession.value">
      <InProgressBtn v-if="status === 'in-progress'" :session="useSessionComposable.currentSession.value"/>  
      <StoppedBtn v-if="status === 'stopped'" :session="useSessionComposable.currentSession.value"/>
      <CompletedBtn v-else-if="status === 'completed'" :sessionableId="sessionableId" :sessionableType="sessionableType" />
    </div>

    <VideoRoom ref="videoRoom" v-if="useSessionComposable.currentSession.value?.status == SessionStatus.InProgress" :role="role" :session="useSessionComposable.currentSession.value"/>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, onMounted } from 'vue';

// composables
import useSession from '@/composables/utils/Session/useSession'

// stores
import { sessionStore } from '@/stores/session/session';
import { videoRoomStore } from '@/stores/video_room/video_room';

// relative components
import StartBtn from './components/StartBtn.vue';
import InProgressBtn from './components/InProgressBtn.vue';
import VideoRoom from './components/VideoRoom.vue'
import StoppedBtn from './components/StoppedBtn.vue';
import CompletedBtn from './components/CompletedBtn.vue'
import SessionStatus from '@/enum/modules/session/SessionStatus';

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
})

// state
const videoRoom = ref<typeof VideoRoom>()
const useSessionComposable = useSession(props.sessionableId, props.sessionableType)

// computed
const status = computed(() => useSessionComposable.currentSession.value?.status)

onMounted(() => {
  sessionStore().listen(props.sessionableId, props.sessionableType)

  // listen to Video Room Creation
  videoRoomStore().listenToVideoRoomCreation(props.sessionableId, props.sessionableType)
})
</script>