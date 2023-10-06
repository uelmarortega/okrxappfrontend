<template>
  <label class="flex items-center text-white">
    <Fa v-if="toggle" :icon="['fal', 'microphone']" class="mr-3 text-lg" />
    <Fa v-else :icon="['fal', 'microphone-slash']" class="mr-3 text-lg" />
    <Toggle v-model="toggle" @change="handleMicrophoneEnabledChange" />
  </label>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref } from 'vue'
import { Toggle } from 'flowbite-vue'
import { videoRoomStore } from '@/stores/video_room/video_room';

// state
const toggle = ref(false)

// functions
function handleMicrophoneEnabledChange() {
  videoRoomStore().mediaDeviceManager?.setMicrophoneEnabled(toggle.value)
}

onMounted(() => {
  toggle.value = videoRoomStore().mediaDeviceManager?.isMicrophoneEnabled || false
})
</script>