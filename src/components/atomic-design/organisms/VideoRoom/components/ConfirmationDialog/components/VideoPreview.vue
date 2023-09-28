<template>
  <div>
    <video class="rounded" ref="videoElement" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch } from 'vue'

import VideoStream from '@/lib/Media/VideoStream';
import { videoRoomStore } from '@/stores/video_room/video_room';

const videoElement = ref<HTMLVideoElement>()
const videoStream = ref<VideoStream>()

// computed
const mediaDeviceManager = computed(() => videoRoomStore().mediaDeviceManager)
const stream = computed(() => videoStream.value?.merger?.result)

onMounted(() => {
  if (mediaDeviceManager.value) {
    videoStream.value = new VideoStream(mediaDeviceManager.value)
  }
})

watch(() => stream.value, (stream) => {
  if (videoElement.value && stream) {
    videoElement.value.srcObject = stream
  }
})
</script>