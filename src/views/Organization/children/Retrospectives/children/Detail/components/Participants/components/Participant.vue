<template>
  <div class="flex">
    <div class="mx-auto relative">
      <SoundMeter v-if="soundMeter" :expandSize="5" :soundMeter="soundMeter" />
      <UserAvatar :user="user" :size="40" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies 
import { type PropType, computed } from 'vue';

// types
import type { RetrospectiveUser } from '@/types/Retrospective/RetrospectiveUser';

// stores
import { userStore } from '@/stores/user';
import { authStore } from '@/stores/auth';

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import SoundMeter from '@/components/atomic-design/organisms/VideoRoom/components/SoundMeter.vue';
import { videoRoomStore } from '@/stores/video_room/video_room';
import RemoteFeedType from '@/enum/modules/video_room/RemoteFeedType';

const props = defineProps({
  retrospectiveUser: {
    type: Object as PropType<RetrospectiveUser>,
    required: true
  }
})

// computed
const user = computed(() => userStore().entries.find(i => i.user_id == props.retrospectiveUser.user_id))
const isSelf = computed(() => props.retrospectiveUser.user_id == authStore().user.user_id)
const soundMeter = computed(() => {
  if (isSelf.value) {
    return videoRoomStore().webrtc?.mainHandle?.soundMeter
  } else {
    const audio_remote_feed = videoRoomStore().webrtc?.remoteFeeds?.find((feed) => feed.type == RemoteFeedType.Audio)
    return audio_remote_feed?.soundMeter
  }
})
</script>