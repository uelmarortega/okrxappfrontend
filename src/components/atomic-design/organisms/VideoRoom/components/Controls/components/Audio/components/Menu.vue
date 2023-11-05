<template>
  <dropdown placement="top">
    <template #trigger>
      <span class="cursor-pointer px-1 text-white">
        <Fa :icon="['fal', 'chevron-up']"></Fa>
      </span>
    </template>
    <div class="whitespace-nowrap">
      <div class="border-b p-3">
        <div class="text-gray-500 text-sm mb-2">Microphones</div>
        <div
          @click="changeMicrophone(microphone)"
          v-for="microphone in microphones"
          :key="microphone.label"
          class="hover:bg-gray-200 cursor-pointer p-1 rounded relative pl-6"
          :class="{ 'font-semibold': currentMicrophone?.deviceId == microphone.deviceId }"
        >
          <Fa
            v-if="currentMicrophone?.deviceId == microphone.deviceId"
            :icon="['fas', 'check']"
            class="mr-2 text-success absolute left-[5px] top-[8px]"
          />
          {{ microphone.label }}
        </div>
      </div>
      <div class="p-3">
        <div class="text-gray-500 text-sm mb-2">Speakers</div>
        <div
          @click="changeSpeaker(speaker)"
          v-for="speaker in speakers"
          :key="speaker.label"
          class="hover:bg-gray-200 cursor-pointer p-1 rounded relative pl-6"
          :class="{ 'font-semibold': currentSpeaker?.deviceId == speaker.deviceId }"
        >
          <Fa
            v-if="currentSpeaker?.deviceId == speaker.deviceId"
            :icon="['fas', 'check']"
            class="mr-2 text-success absolute left-[5px] top-[8px]"
          />
          {{ speaker.label }}
        </div>
      </div>
    </div>
  </dropdown>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'
import { Dropdown } from 'flowbite-vue'
import { videoRoomStore } from '@/stores/video_room/video_room'

// computed
const microphones = computed(
  () =>
    videoRoomStore().mediaDeviceManager?.devices?.filter(
      (device: MediaDeviceInfo) => device.kind === 'audioinput'
    )
)
const speakers = computed(
  () =>
    videoRoomStore().mediaDeviceManager?.devices?.filter(
      (device: MediaDeviceInfo) => device.kind === 'audiooutput'
    )
)
const currentMicrophone = computed(() => videoRoomStore().mediaDeviceManager?.microphone)
const currentSpeaker = computed(() => videoRoomStore().mediaDeviceManager?.speaker)

// functions
function changeMicrophone(device: InputDeviceInfo) {
  videoRoomStore().mediaDeviceManager?.setMicrophone(device)
}

function changeSpeaker(device: InputDeviceInfo) {
  videoRoomStore().mediaDeviceManager?.setSpeaker(device)
}
</script>
