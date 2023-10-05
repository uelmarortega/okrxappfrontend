<template>
  <div>
    <StartBtn v-if="status == null" :sessionableId="sessionableId" :sessionableType="sessionableType"/>
    <div v-else-if="useSessionComposable.currentSession.value">
      <InProgressBtn v-if="status === 'in-progress'" :session="useSessionComposable.currentSession.value"/>  
      <StoppedBtn v-if="status === 'stopped'" :session="useSessionComposable.currentSession.value"/>
      <CompletedBtn v-else-if="status === 'completed'" :sessionableId="sessionableId" :sessionableType="sessionableType" />
    </div>

    <VideoRoom ref="videoRoom" v-if="useSessionComposable.currentSession.value" :session="useSessionComposable.currentSession.value"/>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, computed, ref } from 'vue';

// composables
import useSession from '@/composables/utils/Session/useSession'

// relative components
import StartBtn from './components/StartBtn.vue';
import InProgressBtn from './components/InProgressBtn.vue';
import VideoRoom from './components/VideoRoom.vue'
import StoppedBtn from './components/StoppedBtn.vue';
import CompletedBtn from './components/CompletedBtn.vue'

const props = defineProps({
  sessionableId: {
    type: Number,
    required: true
  },
  sessionableType: {
    type: String,
    required: true
  }
})

const useSessionComposable = useSession(props.sessionableId, props.sessionableType)
// state
const videoRoom = ref<typeof VideoRoom>()

// computed
const status = computed(() => useSessionComposable.currentSession.value?.status)
</script>