<template>
  <div>
    <!-- slow signal indicator -->
    <div class="absolute top-2 left-2">
      <div v-if="isMuted">
        <Fa :icon="['fas', 'volume-xmark']" />
      </div>
    </div>
    <div class="absolute bottom-2 left-2 flex">
      <div v-if="slowLink" class="text-danger mr-2">
        <Fa :icon="['fas', 'wifi']" />
      </div>
      <div
        v-if="isSharingScreen"
        class="text-success"
        v-tippy="
          isSelf ? 'You are sharing your screen' : `${user.profile?.first_name}'s is Screen Sharing`
        "
      >
        <Fa :icon="['fal', 'desktop']" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'

// types
import type { VideoRoomUser } from '@/types/VideoRoom/VideoRoomUser'
import { videoRoomStore } from '@/stores/video_room/video_room'
import RemoteFeedType from '@/enum/modules/video_room/RemoteFeedType'
import { userStore } from '@/stores/user'
import type { User } from '@/types/User/User'

const props = defineProps({
  videoRoomUser: {
    type: Object as PropType<VideoRoomUser>,
    required: true
  },
  isSelf: {
    type: Boolean
  }
})

// computed
const isMuted = computed(() => {
  if (props.isSelf) {
    return !videoRoomStore().mediaDeviceManager?.isMicrophoneEnabled
  } else {
    return !props.videoRoomUser.is_microphone_on
  }
})
const slowLink = computed(() => {
  if (props.isSelf) {
    return (
      videoRoomStore().webrtc?.mainHandle?.slowLink ||
      videoRoomStore().webrtc?.videoHandle?.slowLink
    )
  }
  return null
})
const isSharingScreen = computed(() => {
  if (props.isSelf) {
    return videoRoomStore().webrtc?.screenShareHandle?.isActive
  } else {
    return props.videoRoomUser.remote_feeds?.find((i) => i.type === RemoteFeedType.ScreenShare)
  }
})
const user = computed(
  () => userStore().entries.find((i) => i.user_id == props.videoRoomUser.user_id) as User
)
</script>
