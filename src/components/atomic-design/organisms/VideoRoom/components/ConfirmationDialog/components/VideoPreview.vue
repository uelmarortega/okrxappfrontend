<template>
  <div class="relative">
    <video
      v-show="isCameraEnabled"
      class="rounded-t absolute object-cover w-[100%] h-[100%]"
      ref="videoElement"
      autoplay
    />
    <div
      v-if="!isCameraEnabled"
      class="absolute top-[50%] translate-y-[-50%] left-[50%] translate-x-[-50%] text-white text-center"
    >
      <Fa :icon="['fal', 'video-slash']" />
      <div class="text-center">Your camera is turned off</div>
    </div>
    <Spatial class="w-[100%]" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, watch, onUnmounted } from 'vue'

// lib
import VideoStream from '@/lib/Media/VideoStream'

// store
import { videoRoomStore } from '@/stores/video_room/video_room'

// common components
import Spatial from '@/components/atomic-design/atoms/icons/Spatial.vue'

const videoElement = ref<HTMLVideoElement>()
const videoStream = ref<VideoStream>()

// computed
const mediaDeviceManager = computed(() => videoRoomStore().mediaDeviceManager)
const stream = computed(() => videoStream.value?.merger?.result)
const isCameraEnabled = computed(() => videoRoomStore().mediaDeviceManager?.isCameraEnabled)

onMounted(() => {
  if (mediaDeviceManager.value) {
    videoStream.value = new VideoStream(mediaDeviceManager.value)
    videoStream.value.initialize()
  }
})
onUnmounted(() => {
  videoStream.value?.destroy()
})

watch(
  () => stream.value,
  (stream) => {
    if (videoElement.value && stream) {
      videoElement.value.srcObject = stream
    }
  }
)
</script>
