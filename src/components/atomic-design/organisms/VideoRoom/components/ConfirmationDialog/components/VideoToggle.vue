<template>
  <label class="flex items-center text-white">
    <Fa v-if="cameraToggle" :icon="['fal', 'video']" class="mr-3 text-lg" />
    <Fa v-else :icon="['fal', 'video-slash']" class="mr-3 text-lg" />
    <Toggle v-model="cameraToggle" @change="handleCameraEnabledChange" />
  </label>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref } from 'vue'
import { Toggle } from 'flowbite-vue'
import { videoRoomStore } from '@/stores/video_room/video_room';

// state
const cameraToggle = ref(false)

// functions
function handleCameraEnabledChange() {
  videoRoomStore().mediaDeviceManager?.setCameraEnabled(cameraToggle.value)
}

onMounted(() => {
  cameraToggle.value = videoRoomStore().mediaDeviceManager?.isCameraEnabled || false
})
</script>