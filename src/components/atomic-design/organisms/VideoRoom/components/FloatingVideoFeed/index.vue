<template>
  <div>
    <VideoFeeds :video-room="videoRoom" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// types
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom';

// relative components
import VideoFeeds from '../VideoFeeds/index.vue'

const props = defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true,
  },
})
</script>