<template>
  <Teleport to="body">
    <div
      v-if="webRtcStatus == 'pending'"
      class="top-0 left-0 fixed h-full w-full z-[60] bg-gray-100 overflow-auto dark:bg-black-700"
    >
      <div v-if="isSomethingWrong" class="h-full flex items-center justify-center">
        <div class="mx-auto">
          <div class="text-center mb-3">
            <Fa class="mx-auto text-[50px] text-danger" :icon="['fal', 'circle-exclamation']" />
          </div>
          <div>Something went wrong...</div>
        </div>
      </div>
      <div v-else-if="isNotAllowed" class="h-full flex items-center justify-center">
        <div class="mx-auto">
          <div class="text-center mb-3">
            <Fa class="mx-auto text-[50px] text-danger" :icon="['fal', 'lock']" />
          </div>
          <div class="dark:text-black-400">You are not allowed to participate in this call.</div>
          <div class="text-center mt-5">
            <RouterLink class="text-primary dark:text-white" :to="leaveUrl"> Back to Home </RouterLink>
          </div>
        </div>
      </div>
      <div v-else-if="isLoading" class="h-full flex items-center justify-center">
        <div class="mx-auto">
          <Spinner color="purple" class="mb-3 mx-auto" size="6" />
          <div class="dark:text-black-400">Preparing Servers...</div>
        </div>
      </div>
      <ConfirmationDialog
        @joined="handleJoined"
        v-else
        :video-room="videoRoom"
        :leaveUrl="leaveUrl"
      />
    </div>
    <div v-else>
      <Controls :video-room="videoRoom" :leaveUrl="leaveUrl" :isDefaultEmojiHidden="isDefaultEmojiHidden" :isChatDisabled="isChatDisabled" />
      <FloatingVideoFeed
        :video-room="videoRoom"
        :disableFloatingVideoFeedForUserIds="disableFloatingVideoFeedForUserIds"
        :isFloatingVideoFeedMinimizedIfNoVideo="isFloatingVideoFeedMinimizedIfNoVideo"
      />
      <ConnectionDialog />
      <Encouragements :video-room="videoRoom" />
    </div>
  </Teleport>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType, onUnmounted } from 'vue'
import { Spinner } from 'flowbite-vue'

// store
import { videoRoomStore } from '@/stores/video_room/video_room'

// types
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'

// store
import { videoRoomUserStore } from '@/stores/video_room/video_room_user'
import { authStore } from '@/stores/auth'

// relative components
import Controls from './components/Controls/index.vue'
import FloatingVideoFeed from './components/FloatingVideoFeed/index.vue'
import ConfirmationDialog from './components/ConfirmationDialog/index.vue'
import ConnectionDialog from './components/ConnectionDialog.vue'
import Encouragements from './components/Encouragements/index.vue'

const props = defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true
  },
  name: {
    type: String,
    default: 'Video Room'
  },
  leaveUrl: {
    type: [Object, String],
    default: () => ({ name: 'dashboard' })
  },
  disableFloatingVideoFeedForUserIds: {
    type: Array as PropType<number[]>,
    required: true
  },
  isFloatingVideoFeedMinimizedIfNoVideo: {
    type: Boolean,
  },
  isDefaultEmojiHidden: {
    type: Boolean
  },
  isChatDisabled: {
    type: Boolean
  },
})

const emits = defineEmits(['joined'])

// computed
const webRtcStatus = computed(() => videoRoomStore().webrtc?.status || 'pending')

// state
const isLoading = ref(true)
const isSomethingWrong = ref(false)
const isNotAllowed = ref(false)

// methods
function prepareVideoRoom() {
  Promise.all([
    videoRoomStore().listen(props.videoRoom.video_room_id),
    videoRoomStore().fetchIceServers(),
    videoRoomUserStore().listen(props.videoRoom.video_room_id),
    videoRoomUserStore().get({
      params: { video_room_id: props.videoRoom.video_room_id, not_paginated: true }
    })
  ])
    .then(() => {
      isLoading.value = false
      checkAccess()
    })
    .catch((error) => {
      isSomethingWrong.value = true
      console.error(error)
    })
}
function checkAccess() {
  // check if the current user is allowed to join the video room by checking if he is a participant.
  const video_room_user = videoRoomUserStore().entries.find(
    (i) =>
      i.video_room_id == props.videoRoom.video_room_id && i.user_id == authStore().user?.user_id
  )
  isNotAllowed.value = video_room_user == null
}
function handleJoined() {
  emits('joined')
}

onMounted(() => {
  prepareVideoRoom()
})
onUnmounted(() => {
  videoRoomStore().destroyWebrtc()
})
</script>
