<template>
  <div
    class="min-w-[100px] min-h-[100px] relative rounded bg-gray-900 text-white"
    :class="{ 'ring-4': isSpeaking }"
  >
    <VideoPlayer
      @click="expandView"
      :is-self="isSelf"
      :video-feed="videoRemoteFeed"
      v-if="isVideoEnabled"
      class="cursor-pointer rounded absolute object-cover w-[100%] h-[100%]"
      ref="videoElement"
    />
    <div class="absolute top-[50%] w-full translate-y-[-50%]" v-else>
      <div v-if="user" class="text-center p-3">
        <UserAvatar :user="user" class="inline-block mb-2" :size="40" />
        <div>
          <div class="truncate">{{ user.profile?.full_name }}</div>
          <div class="truncate text-gray-400 text-xs">{{ user.profile?.role }}</div>
        </div>
      </div>
    </div>

    <div v-if="!isConnected" class="absolute h-full top-0 w-full left-0 bg-gray-800/50">
      <div class="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
        <Spinner />
      </div>
    </div>

    <Indicators :video-room-user="videoRoomUser" :is-self="isSelf" />
    <ExpandedView
      ref="expandedView"
      v-if="isVideoEnabled"
      :video-feed="videoRemoteFeed"
      :is-self="isSelf"
    />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, watch, ref } from 'vue'
import { Spinner } from 'flowbite-vue'

// composables
import useSoundMeter from '@/composables/utils/VideoRoom/useSoundMeter'

// types
import type { VideoRoomUser } from '@/types/VideoRoom/VideoRoomUser'

// enum
import IceState from '@/enum/modules/video_room/IceState'

// store
import { userStore } from '@/stores/user'
import { videoRoomStore } from '@/stores/video_room/video_room'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

// relative components
import Indicators from './components/Indicators.vue'
import VideoPlayer from './components/VideoPlayer.vue'
import ExpandedView from './components/ExpandedView.vue'

const props = defineProps({
  videoRoomUser: {
    type: Object as PropType<VideoRoomUser>,
    required: true
  }
})

// state
const videoElement = ref<HTMLVideoElement>()
const soundMeterComposable = useSoundMeter()
const expandedView = ref<typeof ExpandedView>()

// computed
const user = computed(() =>
  userStore().entries.find((i) => i.user_id == props.videoRoomUser.user_id)
)
const isSelf = computed(() => props.videoRoomUser.user_id == videoRoomStore().webrtc?.userId)
const isVideoEnabled = computed(() =>
  isSelf.value
    ? videoRoomStore().mediaDeviceManager?.isCameraEnabled
    : videoRemoteFeed.value != null
)
const audioRemoteFeed = computed(
  () => props.videoRoomUser.remote_feeds?.find((i) => i.type == 'audio')
)
const soundMeter = computed(() => {
  return isSelf.value
    ? videoRoomStore().webrtc?.mainHandle?.soundMeter
    : audioRemoteFeed.value?.soundMeter
})
const isSpeaking = computed(() => {
  return (
    soundMeterComposable.isSpeaking.value &&
    !(isSelf.value && !videoRoomStore().mediaDeviceManager?.isMicrophoneEnabled)
  )
})
const videoRemoteFeed = computed(
  () => props.videoRoomUser.remote_feeds?.find((i) => i.type == 'webcam')
)
const isConnected = computed(() => {
  if (isSelf.value) {
    return (
      videoRoomStore().webrtc?.mainHandle?.state == IceState.Connected &&
      !(
        videoRoomStore().webrtc?.videoHandle?.handle &&
        videoRoomStore().webrtc?.videoHandle?.state != IceState.Connected
      )
    )
  } else {
    return (
      audioRemoteFeed.value?.state == IceState.Connected &&
      !(videoRemoteFeed.value && videoRemoteFeed.value?.state != IceState.Connected)
    )
  }
})

// functions
function expandView() {
  if (expandedView.value) {
    expandedView.value.show()
  }
}

watch(
  () => soundMeter.value,
  () => {
    if (soundMeter.value) {
      soundMeterComposable.setSoundMeter(soundMeter.value)
    }
  },
  { immediate: true }
)
</script>
