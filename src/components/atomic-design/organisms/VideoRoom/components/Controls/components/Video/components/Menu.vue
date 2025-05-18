<template>
  <div>
    <dropdown placement="top">
      <template #trigger>
        <span class="cursor-pointer px-1 text-white">
          <Fa :icon="['fal', 'chevron-up']"></Fa>
        </span>
      </template>
      <div class="whitespace-nowrap dark:bg-black-600">
        <div class="border-b p-3 dark:border-b-gray-600">
          <div class="text-gray-500 text-sm mb-2 dark:text-black-400">Cameras</div>
          <div
            @click="changeCamera(camera)"
            v-for="camera in cameras"
            :key="camera.label"
            class="hover:bg-gray-200 cursor-pointer p-1 rounded relative pl-6 dark:text-black-400 dark:hover:bg-black-700 dark:hover:text-white"
            :class="{ 'font-semibold dark:text-white': currentCamera?.deviceId == camera.deviceId }"
          >
            <Fa
              v-if="currentCamera?.deviceId == camera.deviceId"
              :icon="['fas', 'check']"
              class="mr-2 text-success absolute left-[5px] top-[8px]"
            />
            {{ camera.label }}
          </div>
        </div>
        <div class="border-b p-3 dark:border-b-gray-600">
          <div class="text-gray-500 text-sm mb-2 dark:text-black-400">Virtual Background</div>
          <div @click="showBackgroundSelector" class="font-semibold cursor-pointer dark:p-1 dark:rounded dark:pl-2 dark:text-black-400 dark:hover:bg-black-700 dark:hover:text-white">
            Change Background
          </div>
        </div>
      </div>
    </dropdown>
    <VirtualBackgroundSelector ref="virtualBackgroundSelector" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'
import { Dropdown } from 'flowbite-vue'
import { videoRoomStore } from '@/stores/video_room/video_room'

// computed
const cameras = computed(
  () =>
    videoRoomStore().mediaDeviceManager?.devices?.filter(
      (device: MediaDeviceInfo) => device.kind === 'videoinput'
    )
)
const currentCamera = computed(() => videoRoomStore().mediaDeviceManager?.camera)

// relative components
import VirtualBackgroundSelector from './VirtualBackgroundSelector/index.vue'

const virtualBackgroundSelector = ref()

// methods
function changeCamera(device: InputDeviceInfo) {
  videoRoomStore().mediaDeviceManager?.setCamera(device)
}

function showBackgroundSelector() {
  virtualBackgroundSelector.value?.show()
}
</script>
