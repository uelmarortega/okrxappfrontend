<template>
  <div
    class="rounded-t fixed bg-gray-900 z-20 bottom-[0px] left-[50%] translate-x-[-50%] w-[500px] flex text-[15px] p-1"
  >
    <div class="flex items-center">
      <Audio :videoRoom="videoRoom" />
      <Video class="mr-3" :videoRoom="videoRoom" />
      <div>
        <MinimizedFloatingVideoFeed :video-room="videoRoom" />
      </div>
    </div>
    <div class="grow justify-center flex items-center">
      <ScreenShare :video-room="videoRoom" :leaveUrl="leaveUrl" />
      <div>
        <button
          class="w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center"
        >
          <FullScreenIcon />
        </button>
      </div>
      <Encouragement :videoRoom="videoRoom" />
      <div>
        <button
          class="w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center"
        >
          <ControlIcon />
        </button>
      </div>
      <div>
        <button
          class="w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center"
        >
          <ChatIcon />
        </button>
      </div>
    </div>
    <div class="flex items-center">
      <div>
        <router-link
          :to="leaveUrl"
          class="w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white bg-danger"
        >
          <Fa :icon="['fal', 'phone-hangup']" />
        </router-link>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'

// common components
import ControlIcon from '@/components/atomic-design/atoms/icons/videoRoom/Control.vue'
import FullScreenIcon from '@/components/atomic-design/atoms/icons/videoRoom/FullScreen.vue'
import ChatIcon from '@/components/atomic-design/atoms/icons/videoRoom/Chat.vue'

// relative components
import Audio from './components/Audio/index.vue'
import Video from './components/Video/index.vue'
import ScreenShare from './components/ScreenShare/index.vue'
import Encouragement from './components/Encouragement/index.vue'
import MinimizedFloatingVideoFeed from './components/MinimizedFloatingVideoFeed/index.vue'

const props = defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true
  },
  leaveUrl: {
    type: [Object, String],
    default: () => ({ name: 'dashboard' })
  }
})

//
</script>
