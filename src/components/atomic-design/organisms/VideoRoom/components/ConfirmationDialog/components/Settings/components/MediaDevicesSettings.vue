<template>
  <div>
    <div class="text-lg mb-3 dark:text-black-400">Media Devices</div>

    <div class="mb-3">
      <div class="text-gray-500 mb-2 dark:text-black-400">Camera</div>
      <Select @change="handChangeCamera" v-model="camera" :options="cameras" size="sm" />
    </div>
    <div class="mb-3">
      <div class="text-gray-500 mb-2 dark:text-black-400">Microphone</div>
      <Select
        @change="handChangeMicrophone"
        v-model="microphone"
        :options="microphones"
        size="sm"
      />
    </div>
    <div class="mb-3">
      <div class="text-gray-500 mb-2 dark:text-black-400">Speakers</div>
      <Select @change="handChangeSpeaker" v-model="speaker" :options="speakers" size="sm" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { videoRoomStore } from '@/stores/video_room/video_room'
import { Select } from 'flowbite-vue'
import { computed, ref, watch } from 'vue'

// state
const camera = ref()
const microphone = ref()
const speaker = ref()

// computed
const devices = computed(() => videoRoomStore().mediaDeviceManager?.devices || [])
const cameras = computed(() =>
  devices.value
    .filter((device) => device.kind == 'videoinput')
    .map((device) => ({ name: device.label, value: device.deviceId }))
)
const microphones = computed(() =>
  devices.value
    .filter((device) => device.kind == 'audioinput')
    .map((device) => ({ name: device.label, value: device.deviceId }))
)
const speakers = computed(() =>
  devices.value
    .filter((device) => device.kind == 'audiooutput')
    .map((device) => ({ name: device.label, value: device.deviceId }))
)
const mediaDeviceManager = computed(() => videoRoomStore().mediaDeviceManager)

// methods
function handChangeCamera() {
  const device = devices.value.find((device) => device.deviceId == camera.value)
  if (device) {
    videoRoomStore().mediaDeviceManager?.setCamera(device)
  }
}
function handChangeMicrophone() {
  const device = devices.value.find((device) => device.deviceId == microphone.value)
  if (device) {
    videoRoomStore().mediaDeviceManager?.setMicrophone(device)
  }
}
function handChangeSpeaker() {
  const device = devices.value.find((device) => device.deviceId == speaker.value)
  if (device) {
    videoRoomStore().mediaDeviceManager?.setSpeaker(device)
  }
}

watch(
  () => [
    mediaDeviceManager.value?.camera,
    mediaDeviceManager.value?.microphone,
    mediaDeviceManager.value?.speaker
  ],
  () => {
    camera.value = videoRoomStore().mediaDeviceManager?.camera?.deviceId
    microphone.value = videoRoomStore().mediaDeviceManager?.microphone?.deviceId
    speaker.value = videoRoomStore().mediaDeviceManager?.speaker?.deviceId
  },
  { immediate: true }
)
</script>
