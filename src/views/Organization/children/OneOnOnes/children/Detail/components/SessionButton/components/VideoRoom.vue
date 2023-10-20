<template>
  <div>
    <VideoRoomVue v-if="session.status == 'in-progress'" :videoRoom="videoRoom" :disableFloatingVideoFeedForUserIds="disableFloatingVideoFeedForUserIds" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from "vue";

// common components
import VideoRoomVue from '@/components/atomic-design/organisms/VideoRoom/index.vue'

// stores
import { videoRoomStore } from "@/stores/video_room/video_room";

// types
import type { VideoRoom } from "@/types/VideoRoom/VideoRoom";
import type { Session } from "@/types/Session/Session";

const props = defineProps({
  session: {
    type: Object as PropType<Session>,
    required: true
  },
  disableFloatingVideoFeedForUserIds: {
    type: Array as PropType<number[]>,
    required: true
  },
})

// computed
const videoRoom = computed<VideoRoom>(() => videoRoomStore().entries.find((i: any) => i.video_roomable_id == props.session.sessionable_id && i.video_roomable_type == props.session.sessionable_type))
</script>