<template>
  <div v-if="status != 'connected'" class="absolute h-full w-full bg-gray-900/80 top-0 left-0 z-[1000] flex items-center">
    <div v-if="status == 'connecting'" class="mx-auto text-white">
      <Spinner class="mb-3 mx-auto" size="6" />
      <div> Connecting to Video Room... </div>
    </div>
    <div v-else-if="status == 'disconnected'" class="mx-auto text-white text-center">
      <div class="mb-3">
        <Fa class="mx-auto text-[50px] text-danger" :icon="['fas', 'wifi-slash']"/>
      </div>
      <div> Looks like something went wrong. Please try again. </div>
      <div class="mt-3">
        <Button size="lg" class="mr-2" @click="webrtc?.reconnect()"> Try Again </Button>
        <Button size="lg" @click="$emit('dismiss')" color="light"> Cancel </Button>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { videoRoomStore } from '@/stores/video_room/video_room';
import { Spinner, Button } from 'flowbite-vue';
import { computed, ref } from 'vue';

const emit = defineEmits(['dismiss'])

// computed
const webrtc = computed(() => videoRoomStore().webrtc)
const status = computed(() => webrtc.value?.status)
</script>