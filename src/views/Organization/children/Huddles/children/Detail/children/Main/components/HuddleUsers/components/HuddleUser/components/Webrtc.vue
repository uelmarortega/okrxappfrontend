<template>
  <div>
    <SoundMeter v-if="videoRoomUserComposable.soundMeter.value" :expandSize="5"
      :soundMeter="videoRoomUserComposable.soundMeter.value" />

    <!-- online indicator -->
    <div v-if="videoRoomUserComposable.webrtc.value">
      <div :class="videoRoomUserComposable.isConnected.value ? 'bg-success' : (videoRoomUserComposable.isConnecting.value ? 'bg-primary' : 'bg-danger')" v-tippy="{
        content: videoRoomUserComposable.isConnected.value
          ? `<span class='text-success'>Online</span>`
          : `<span class='${videoRoomUserComposable.isConnecting.value ? 'text-primary' : 'text-danger'}'>Offline</span>`
      }" class="z-[1] absolute h-[10px] w-[10px] rounded-full bottom-0 right-0"></div>

      <div v-if="videoRoomUserComposable.isMuted.value && videoRoomUserComposable.isConnected.value"
        class="z-[1] absolute bottom-[-8px] left-[-5px] text-[10px] text-danger" v-tippy="{ content: 'Muted' }">
        <Fa :icon="['fas', 'volume-xmark']" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { HuddleUser } from '@/types/Huddle/HuddleUser';

// common components
import SoundMeter from '@/components/atomic-design/organisms/VideoRoom/components/SoundMeter.vue'
import useVideoRoomUser from '@/composables/utils/VideoRoom/useVideoRoomUser';

const props = defineProps({
  huddleUser: {
    type: Object as PropType<HuddleUser>,
    required: true
  },
})

// computed
const videoRoomUserComposable = computed(() => useVideoRoomUser(props.huddleUser.user_id))
</script>