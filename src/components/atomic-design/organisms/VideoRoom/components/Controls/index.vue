<template>
  <div class="rounded-t fixed bg-gray-900 z-[1010] bottom-[0px] left-[50%] translate-x-[-50%] w-[500px] flex text-[15px] p-1">
    <div class="flex items-center">
      <Audio :videoRoom="videoRoom" />
      <Video class="mr-3" :videoRoom="videoRoom" />
      <div>
        <MinimizedFloatingVideoFeed :video-room="videoRoom" />
      </div>
    </div>
    <div class="grow justify-center flex items-center">
      <ScreenShare :video-room="videoRoom" :leaveUrl="leaveUrl" />
      <!-- <div>
        <button
          class="w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center"
        >
          <FullScreenIcon />
        </button>
      </div> -->
      <Encouragement :videoRoom="videoRoom" :isShownByDefault="!isDefaultEmojiHidden" />
      <div>
        <ControlView />
      </div>
      <div v-if="!isChatDisabled">
        <button v-tippy="{ content: (chatStore().isWidgetExpanded ? 'Hide Chat Box' : 'Show Chat Box') }"
          @click="chatStore().toggleChatWidget()" :class="chatStore().isWidgetExpanded ? 'text-success' : 'text-white'"
          class="w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center relative">
          <ChatIcon :class="chatStore().isWidgetExpanded ? 'success' : ''" />

          <div v-if="unreadChatsCount > 0"
            class="absolute top-[0px] right-[-0px] rounded text-sm text-white bg-danger px-1">
            {{ unreadChatsCount > 9 ? '9+' : unreadChatsCount }}
          </div>
        </button>
      </div>
      <div v-if="authStore().isCurrentOrganizationGoTeam">
        <Recorder />
      </div>
    </div>
    <div class="flex items-center">
      <div>
        <router-link :to="leaveUrl"
        v-tippy="{ content: 'Leave Call' }"
          class="w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white bg-danger">
          <Fa :icon="['fal', 'phone-hangup']" />
        </router-link>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'

// common components
// import FullScreenIcon from '@/components/atomic-design/atoms/icons/videoRoom/FullScreen.vue'
import ChatIcon from '@/components/atomic-design/atoms/icons/videoRoom/Chat.vue'

// stores
import { huddleStore } from '@/stores/huddle/huddle'
import { chatStore } from '@/stores/chat/chat'

// relative components
import Audio from './components/Audio/index.vue'
import Video from './components/Video/index.vue'
import ScreenShare from './components/ScreenShare/index.vue'
import Encouragement from './components/Encouragement/index.vue'
import MinimizedFloatingVideoFeed from './components/MinimizedFloatingVideoFeed/index.vue'
import ControlView from './components/ControlView.vue'
import Recorder from './components/Recorder.vue'
import { authStore } from '@/stores/auth'

const props = defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true
  },
  leaveUrl: {
    type: [Object, String],
    default: () => ({ name: 'dashboard' })
  },
  isDefaultEmojiHidden: {
    type: Boolean
  },
  isChatDisabled: {
    type: Boolean,
  },
})

// computed
const unreadChatsCount = computed(() => {
  const count = huddleStore().entries.find(i => i.huddle_id === props.videoRoom.video_roomable_id)?.unread_chats_count ?? 0
  return count
})
</script>
