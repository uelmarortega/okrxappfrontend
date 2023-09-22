<template>
  <Teleport to="body">
    <Controls />
  </Teleport>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';

// store
import { videoRoomStore } from '@/stores/video_room/video_room'

// types
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'

// relative components
import Controls from './components/Controls/index.vue'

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
</script>