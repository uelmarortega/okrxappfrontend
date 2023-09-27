<template>
  <div>
    <button class="w-[40px] text-danger p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center">
      <Fa :icon="['fal', 'headset']" />
    </button>
    <Menu />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// types
import type { VideoRoomUser } from '@/types/VideoRoom/VideoRoomUser';

// relative components
import Menu from './components/Menu.vue';

const props = defineProps({
  videoRoomUser: {
    type: Object as PropType<VideoRoomUser>
  },
})
</script>