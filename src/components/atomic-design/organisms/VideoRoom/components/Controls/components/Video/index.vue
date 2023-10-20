<template>
  <div class="flex items-center">
    <button
      @click="handleClick"
      :class="mediaDeviceManager?.isCameraEnabled ? 'text-success' : 'text-danger'"
      class="w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center"
    >
      <Fa :icon="['fas', 'video']" />
    </button>
    <Menu />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// types
import type { VideoRoomUser } from '@/types/VideoRoom/VideoRoomUser'

// store
import { videoRoomStore } from '@/stores/video_room/video_room'

// relative components
import Menu from './components/Menu.vue'
import { videoRoomUserStore } from '@/stores/video_room/video_room_user'
import { authStore } from '@/stores/auth'
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'

const props = defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true
  }
})

// state
const form = ref<Form>(
  new Form({
    is_camera_on: null
  })
)

// computed
const mediaDeviceManager = computed(() => videoRoomStore().webrtc?.mediaDeviceManager)
const authVideoRoomUser = computed<VideoRoomUser>(() =>
  videoRoomUserStore().entries.find(
    (i: VideoRoomUser) =>
      i.video_room_id == props.videoRoom.video_room_id && i.user_id == authStore().user.user_id
  )
)

// functions
function handleClick() {
  mediaDeviceManager.value?.setCameraEnabled(!mediaDeviceManager.value?.isCameraEnabled)
  form.value.is_camera_on = mediaDeviceManager.value?.isCameraEnabled
  videoRoomUserStore().patch(authVideoRoomUser.value.video_room_user_id, form.value)
}
</script>
