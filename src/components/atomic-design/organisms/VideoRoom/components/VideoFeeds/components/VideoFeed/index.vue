<template>
  <div>
    <!--  -->
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// types
import type { VideoRoomUser } from '@/types/VideoRoom/VideoRoomUser';

const props = defineProps({
  videoRoomUser: {
    type: Object as PropType<VideoRoomUser>
  },
})
</script>