<template>
  <div></div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom';
import { videoRoomUserStore } from '@/stores/video_room/video_room_user';
import type { VideoRoomUser } from '@/types/VideoRoom/VideoRoomUser';

const props = defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true
  },
})

// computed
const videoRoomUsers = computed(() => videoRoomUserStore().entries.filter((entry: VideoRoomUser) => entry.video_room_id == props.videoRoom.video_room_id))

</script>