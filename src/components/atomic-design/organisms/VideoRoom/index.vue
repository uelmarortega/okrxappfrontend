<template>
  <Teleport to="body" v-if="isReady">
    <Controls  />
    <FloatingVideoFeed :video-room="videoRoom"/>
    <ConfirmationDialog />
  </Teleport>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted } from 'vue';

// store
import { videoRoomStore } from '@/stores/video_room/video_room'

// types
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'

// relative components
import Controls from './components/Controls/index.vue'
import FloatingVideoFeed from './components/FloatingVideoFeed/index.vue'
import ConfirmationDialog from './components/ConfirmationDialog/index.vue'

const props = defineProps({
  videoRoomableId: {
    type: Number,
    required: true,
  },
  videoRoomableType: {
    type: String,
    required: true,
  },
})

// computed
const videoRoom = computed(() => videoRoomStore().entries.find((entry: VideoRoom) => entry.video_roomable_id === props.videoRoomableId && entry.video_roomable_type === props.videoRoomableType))
const isReady = computed(() => videoRoomStore().mediaDeviceManager?.isReady)

onMounted(() => {
  videoRoomStore().initializeMediaDeviceManager()
})
</script>