<template>
  <div>
    <button
      @click="handleClick"
      :class="mediaDeviceManager?.isMicrophoneEnabled ? 'text-success' : 'text-danger'"
      class="w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center"
    >
      <Fa :icon="['fas', 'headset']" />
    </button>
    <Menu />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, watch } from 'vue'

// types
import type { VideoRoomUser } from '@/types/VideoRoom/VideoRoomUser'
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'

// store
import { videoRoomStore } from '@/stores/video_room/video_room'
import { videoRoomUserStore } from '@/stores/video_room/video_room_user'
import { authStore } from '@/stores/auth'

// relative components
import Menu from './components/Menu.vue'

const props = defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true
  }
})

// state
const form = ref<Form>(
  new Form({
    is_microphone_on: null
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
  mediaDeviceManager.value?.setMicrophoneEnabled(!mediaDeviceManager.value?.isMicrophoneEnabled)
  form.value.is_microphone_on = mediaDeviceManager.value?.isMicrophoneEnabled
  videoRoomUserStore().patch(authVideoRoomUser.value.video_room_user_id, form.value)
}

watch(
  () => authVideoRoomUser.value?.is_microphone_on,
  (value) => {
    form.value.is_microphone_on = value
  },
  { immediate: true }
)
</script>
