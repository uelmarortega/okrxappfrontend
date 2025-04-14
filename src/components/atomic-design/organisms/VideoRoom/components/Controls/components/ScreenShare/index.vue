<template>
  <div>
    <button
      @click="toggleScreenShare"
      v-tippy="{ content: isActive ? (isSelf ? 'Stop sharing your screen' : (screenSharer ? `${screenSharer.profile?.first_name}'s screen is being shared.` : '')) : 'Share your screen' }"
      :class="isActive ? 'text-success' : 'text-white'"
      class="w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center"
    >
      <Fa :icon="['fal', 'desktop']" />
    </button>
    <ScreenSharePreview v-if="isActive" :video-room="videoRoom" :remoteFeed="remoteFeed" />
    <RemoteScreenShareView
      v-if="!isSelf && isScreenShareViewExpand && remoteFeed"
      :video-room="videoRoom"
      :remote-feed="remoteFeed"
      :leaveUrl="leaveUrl"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType, watch } from 'vue'

// types
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'
import RemoteFeedType from '@/enum/modules/video_room/RemoteFeedType'
import type RemoteFeed from '@/lib/WebRtc/Handles/RemoteFeed'

// store
import { videoRoomStore } from '@/stores/video_room/video_room'
import { authStore } from '@/stores/auth'

// relative components
import ScreenSharePreview from './components/ScreenSharePreview.vue'
import RemoteScreenShareView from './components/RemoteScreenShareView/index.vue'
import { userStore } from '@/stores/user'

defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true
  },
  leaveUrl: {
    type: [Object, String],
    default: () => ({ name: 'dashboard' })
  }
})

// computed
const webrtc = computed(() => videoRoomStore().webrtc)
const remoteFeed = computed(() => {
  return webrtc.value?.remoteFeeds?.find(
    (feed) => feed.type === RemoteFeedType.ScreenShare
  ) as RemoteFeed
})
const isScreenShareViewExpand = computed(() => videoRoomStore().isScreenShareViewExpand)
const isActive = computed(() => {
  return videoRoomStore().webrtc?.screenShareHandle?.isActive || remoteFeed.value != null
})
const isSelf = computed(() => webrtc.value?.screenShareHandle?.isActive)
const screenSharer = computed(() => userStore().entries.find(i => i.user_id === remoteFeed.value?.userId))

// methods
function toggleScreenShare() {
  if (!isActive.value) {
    Swal.fire({
      title: 'Are you sure?',
      text: 'Start sharing your screen.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#4D11F6',
      cancelButtonColor: '#9ca3af',
      confirmButtonText: 'Yes',
      showLoaderOnConfirm: true
    }).then((result) => {
      if (result.isConfirmed) {
        videoRoomStore().webrtc?.initiateScreenShare()
      }
    })
  } else if (isSelf.value) {
    Swal.fire({
      title: 'Are you sure?',
      text: 'Stop sharing your screen.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#4D11F6',
      cancelButtonColor: '#9ca3af',
      confirmButtonText: 'Yes',
      showLoaderOnConfirm: true,
      allowOutsideClick: () => !Swal.isLoading(),
      preConfirm: () => {
        return videoRoomStore().webrtc?.screenShareHandle?.destroy()
      }
    })
  }
}

watch(
  () => remoteFeed.value,
  () => {
    if (remoteFeed.value && remoteFeed.value.userId != authStore().user?.user_id) {
      videoRoomStore().setIsScreenShareViewExpandExpanded(true)
    } else {
      videoRoomStore().setIsScreenShareViewExpandExpanded(false)
    }
  },
  { immediate: true }
)
</script>
