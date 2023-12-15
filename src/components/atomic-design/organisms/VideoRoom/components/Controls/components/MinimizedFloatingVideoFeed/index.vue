<template>
  <div class="relative" id="minimized-floating-video-feed">
    <div v-if="videoRoomStore().isFloatingVideoFeedMinimized">
      <SoundMeter v-if="soundMeter" :expandSize="5" :soundMeter="soundMeter" />
      <UserAvatarVue
        :size="25"
        class="relative cursor-pointer"
        v-if="user"
        :user="user"
        @click="videoRoomStore().setFloatVideoFeedMinimized(false)"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted, onUnmounted, computed } from 'vue'

// types
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'
import type { VideoRoomUser } from '@/types/VideoRoom/VideoRoomUser'

// stores
import { videoRoomStore } from '@/stores/video_room/video_room'
import { userStore } from '@/stores/user'

// enums
import RemoteFeedType from '@/enum/modules/video_room/RemoteFeedType'

// common components
import UserAvatarVue from '@/components/atomic-design/molecules/UserAvatar.vue'
import SoundMeter from '../../../SoundMeter.vue'
import { authStore } from '@/stores/auth'

defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true
  }
})

// state
const currentSpeaker = ref<VideoRoomUser>()
const interval = ref()

// computed
const user = computed(() =>
  userStore().entries.find((i) => i.user_id == currentSpeaker.value?.user_id)
)
const soundMeter = computed(() => {
  if (
    currentSpeaker.value?.user_id == authStore().user?.user_id &&
    videoRoomStore().mediaDeviceManager?.isMicrophoneEnabled
  ) {
    return videoRoomStore().webrtc?.mainHandle?.soundMeter
  } else if ((currentSpeaker.value?.is_microphone_on && currentSpeaker.value?.remote_feeds || []).length > 0) {
    const audio_remote_feed = currentSpeaker.value?.remote_feeds?.find(
      (feed) => feed.type == RemoteFeedType.Audio
    )
    return audio_remote_feed?.soundMeter
  }

  return null
})

// methods
function getCurrentSpeaker() {
  const local_audio_volume = videoRoomStore().mediaDeviceManager?.isMicrophoneEnabled
    ? videoRoomStore().webrtc?.mainHandle?.soundMeter.volume || 0
    : 0
  if (videoRoomStore().sortedSpeakers.length > 0) {
    const remote_speaker = videoRoomStore().sortedSpeakers[0]
    const audio_remote_feed = remote_speaker.remote_feeds?.find(
      (feed) => feed.type == RemoteFeedType.Audio
    )

    if (audio_remote_feed && local_audio_volume < audio_remote_feed.soundMeter?.volume) {
      return remote_speaker
    }
  }

  return videoRoomStore().authVideoRoomUser
}

onMounted(() => {
  currentSpeaker.value = getCurrentSpeaker()

  setInterval(() => {
    currentSpeaker.value = getCurrentSpeaker()
  }, 1000)
})

onUnmounted(() => {
  clearInterval(interval.value)
})
</script>
