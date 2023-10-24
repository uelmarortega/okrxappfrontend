<template>
  <div class="relative">
    <div :class="{ 'is-video-enabled absolute w-full h-full overflow-hidden z-10': isVideoEnabled }" @click="expandView">
      <div class="role absolute top-[5px] left-[5px] text-sm bg-black/50 text-white px-1 rounded"> {{ role }} </div>
      <div class="name absolute bottom-[5px] left-[5px] text-sm bg-black/50 text-white px-1 rounded hidden">
        <div>{{ user.profile?.full_name }}</div>
        <div class="text-gray-400">{{ user.profile?.role }}</div>
      </div>
    </div>

    <div class="absolute-center text-center" v-if="!isVideoEnabled">
      <div class="inline-block rounded-full relative"
        :class="{ 'ring-2 bg-blue-500 shadow-[0_0px_70px_-15px_rgba(0,0,0,0.3)] shadow-blue-500/80': isSpeaking }">
        <UserAvatar :user="user" class="inline-block" :size="100" />

        <!-- online indicator -->
        <div v-if="webrtc">
          <div :class="isConnected ? 'bg-success' : 'bg-danger'" v-tippy="{ content: (isConnected ? `<span class='text-success'>Online</span>` : `<span class='text-danger'>Offline</span>`) }" class="absolute h-[15px] w-[15px]  rounded-full bottom-0 right-0"></div>
        </div>
      </div>
      <div class="pt-3">
        <div class="font-semibold">{{ user.profile?.full_name }}</div>
        <div class="text-sm text-gray-600">{{ user.profile?.role }}</div>
      </div>
    </div>

    <div v-else>
      <VideoPlayer :is-self="isSelf" :video-feed="videoRemoteFeed" v-if="isVideoEnabled"
        class="cursor-pointer rounded absolute object-cover w-[100%] h-[100%]" ref="videoElement" />
      <div v-if="!isConnected" class="absolute h-full top-0 w-full left-0 bg-gray-800/50">
        <div class="absolute-center">
          <Spinner />
        </div>
      </div>

      <ExpandedView ref="expandedView" v-if="isVideoEnabled" :video-feed="videoRemoteFeed" :is-self="isSelf" :currentSubstream="2" />
    </div>
    <Spatial class="w-full" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, ref, watch } from 'vue'
import { Spinner } from 'flowbite-vue';

// composables
import useSoundMeter from '@/composables/utils/VideoRoom/useSoundMeter';

// types
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import { type User } from '@/types/User/User';
import type { VideoRoomUser } from '@/types/VideoRoom/VideoRoomUser';
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom';

// enums
import RemoteFeedType from '@/enum/modules/video_room/RemoteFeedType';
import IceState from '@/enum/modules/video_room/IceState';

// stores
import { userStore } from '@/stores/user';
import { videoRoomUserStore } from '@/stores/video_room/video_room_user';
import { videoRoomStore } from '@/stores/video_room/video_room';

// common components
import Spatial from '@/components/atomic-design/atoms/icons/Spatial.vue';
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';
import VideoPlayer from '@/components/atomic-design/organisms/VideoRoom/components/VideoFeed/components/VideoPlayer.vue';
import ExpandedView from '@/components/atomic-design/organisms/VideoRoom/components/VideoFeed/components/ExpandedView.vue';

const props = defineProps({
  oneOnOneUser: {
    type: Object as PropType<OneOnOneUser>,
    required: true
  },
  role: {
    type: String,
    default: 'Leader'
  },
})

// state
const expandedView = ref<typeof ExpandedView>()
const soundMeterComposable = useSoundMeter()

// computed
const user = computed<User>(() => userStore().entries.find((entry: any) => entry.user_id === props.oneOnOneUser.user_id))
const currentVideoRoom = computed<VideoRoom>(() => videoRoomStore().entries.find((i: any) => i.video_room_id == videoRoomStore().currentVideoRoomId))
const webrtc = computed(() => videoRoomStore().webrtc)
const isSelf = computed(() => props.oneOnOneUser.user_id == webrtc.value?.userId)
const isVideoEnabled = computed(() => (isSelf.value ? videoRoomStore().mediaDeviceManager?.isCameraEnabled : videoRemoteFeed.value != null) && webrtc.value != null)
const videoRoomUser = computed<VideoRoomUser>(() => videoRoomUserStore().entries.find((entry: VideoRoomUser) => entry.video_room_id === currentVideoRoom.value?.video_room_id && entry.user_id === props.oneOnOneUser.user_id))
const audioRemoteFeed = computed(() => videoRoomStore().webrtc?.remoteFeeds.find((entry) => entry.userId == props.oneOnOneUser.user_id && entry.type == RemoteFeedType.Audio))
const videoRemoteFeed = computed(() => videoRoomStore().webrtc?.remoteFeeds.find((entry) => entry.userId == props.oneOnOneUser.user_id && entry.type == RemoteFeedType.Webcam))
const soundMeter = computed(() => {
  return isSelf.value ? videoRoomStore().webrtc?.mainHandle?.soundMeter : audioRemoteFeed.value?.soundMeter
})
const isConnected = computed(() => {
  if (isSelf.value) {
    return videoRoomStore().webrtc?.mainHandle?.state == IceState.Connected && !(videoRoomStore().webrtc?.videoHandle?.handle && videoRoomStore().webrtc?.videoHandle?.state != IceState.Connected)
  } else {
    return audioRemoteFeed.value?.state == IceState.Connected && !(videoRemoteFeed.value && videoRemoteFeed.value?.state != IceState.Connected)
  }
})
const isSpeaking = computed(() => {
  return soundMeterComposable.isSpeaking.value && !(isSelf.value && !videoRoomStore().mediaDeviceManager?.isMicrophoneEnabled)
})

// functions
function expandView() {
  if (expandedView.value) {
    expandedView.value.show()
  }
}

watch(() => soundMeter.value, () => {
  if (soundMeter.value) {
    soundMeterComposable.setSoundMeter(soundMeter.value)
  }
}, { immediate: true })
watch(() => videoRemoteFeed.value?.handle, () => {
  if (videoRemoteFeed.value?.handle) {
    videoRemoteFeed.value.setCurrentSubstream(2, true)
  }
}, { immediate: true })
</script>
<style scoped lang="scss">
.is-video-enabled {
  .role {
    transition: 200ms ease all;
    transform: translateX(-110%);
  }

  .name {
    display: block;
    transition: 200ms ease all;
    transform: translateY(115%);
  }

  &:hover {
    .role {
      transform: translateX(0px);
    }

    .name {
      transform: translateY(0px);
    }
  }
}
</style>