<template>
  <div>
    <div class="">
      <!-- navigation -->
      <div class="flex border-b-2 dark:border-gray-600">
        <div>
          <button
            @click="view = 'media-devices'"
            :class="{ 'text-primary border-b-primary border-b dark:border-white dark:text-white': view == 'media-devices' }"
            class="rounded-t block text-right w-full p-3 dark:text-black-400"
          >
            Media Devices
          </button>
        </div>
        <div>
          <button
            @click="view = 'virtual-backgrounds'"
            :class="{ 'text-primary border-b-primary border-b dark:border-white dark:text-white': view == 'virtual-backgrounds' }"
            class="rounded-t block text-right w-full p-3 dark:text-black-400"
          >
            Virtual Background
          </button>
        </div>
      </div>
    </div>
    <div class="col-span-2 p-4">
      <MediaDevicesSettings v-show="view == 'media-devices'" />
      <VirtualBackgroundSettings v-show="view == 'virtual-backgrounds'" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref } from 'vue'

// relative components
import MediaDevicesSettings from './components/MediaDevicesSettings.vue'
import VirtualBackgroundSettings from './components/VirtualBackgroundSettings/index.vue'

// state
const view = ref('media-devices')
</script>
