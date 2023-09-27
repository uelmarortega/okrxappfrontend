<template>
  <div class="grid grid-cols-3 gap-4 border-t">
    <div class="border-r">
      <!-- navigation -->

      <div class="p-2">
        <button @click="view = 'media-devices'" :class="{ 'text-primary bg-gray-200': view == 'media-devices' }"
          class="rounded block text-right w-full p-3">
          Media Devices
        </button>
      </div>
      <div class="p-2">
        <button @click="view = 'virtual-backgrounds'"
          :class="{ 'text-primary bg-gray-200': view == 'virtual-backgrounds' }" class="rounded block text-right w-full p-3">
          Virtual Background
        </button>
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
import { ref } from 'vue';

// relative components
import MediaDevicesSettings from './components/MediaDevicesSettings.vue';
import VirtualBackgroundSettings from './components/VirtualBackgroundSettings/index.vue';

// state
const view = ref('media-devices')

</script>