<template>
  <Teleport to="body">
    <div
      @mousemove="autoHideName"
      class="fixed top-0 left-0 w-full h-full z-[1011] bg-gray-800 flex flex-col"
    >
      <div class="grid grid-cols-10 grow">
        <div class="col-span-8 relative">
          <VideoPlayer
            :video-feed="remoteFeed"
            class="object-contain h-full w-full absolute"
            :type="RemoteFeedType.ScreenShare"
          />
        </div>
        <ListVideoFeed
          class="col-span-2 relative border-l border-l-slate-600"
          :video-room="videoRoom"
        />

        <!-- screen sharer label -->
        <div class="absolute p-1" v-if="!isNameHidden">
          <div v-if="user" class="text-slate-300 bg-slate-950 px-3 py-1 rounded">
            {{ user.profile?.first_name }}'s Screen
          </div>
        </div>
      </div>
      <div class="flex p-3 border-t border-t-slate-600 items-center">
        <div class="flex">
          <div class="mr-3">
            <button
              @click="exitScreenSharingView"
              color="red"
              v-tippy="'Exit Screen Sharing View'"
              class="w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white bg-danger"
            >
              <Fa :icon="['fal', 'arrow-left']" />
            </button>
          </div>
          <AudioControl :videoRoom="videoRoom" />
          <VideoControl :videoRoom="videoRoom" />
        </div>
        <div class="mx-auto">
          <Encouragement :isShownByDefault="false" :video-room="videoRoom" />
        </div>
        <div>
          <router-link
            :to="leaveUrl"
            v-tippy="'Leave Call'"
            class="w-[40px] p-2 focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center text-white bg-danger"
          >
            <Fa :icon="['fal', 'phone-hangup']" />
          </router-link>
        </div>
      </div>
    </div>
  </Teleport>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, ref } from 'vue'

// lib
import RemoteFeed from '@/lib/WebRtc/Handles/RemoteFeed'

// enum
import RemoteFeedType from '@/enum/modules/video_room/RemoteFeedType'

// store
import { userStore } from '@/stores/user'

// types
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'
import type { User } from '@/types/User/User'

// relative components
import VideoPlayer from '../../../../../VideoFeed/components/VideoPlayer.vue'
import ListVideoFeed from './components/ListVideoFeed.vue'
import AudioControl from '../../../Audio/index.vue'
import VideoControl from '../../../Video/index.vue'
import Encouragement from '../../../Encouragement/index.vue'
import { videoRoomStore } from '@/stores/video_room/video_room'

const props = defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true
  },
  remoteFeed: {
    type: Object as PropType<RemoteFeed>,
    required: true
  },
  leaveUrl: {
    type: [Object, String],
    default: () => ({ name: 'dashboard' })
  }
})

// state
const isNameHidden = ref(false)
const autoHideNameTimeout = ref()

// computed
const user = computed(() =>
  userStore().entries.find((i: User) => i.user_id == props.remoteFeed.userId)
)

// methods
function autoHideName() {
  isNameHidden.value = false
  clearTimeout(autoHideNameTimeout.value)
  autoHideNameTimeout.value = setTimeout(() => {
    // hide name
    isNameHidden.value = true
  }, 3000)
}
function exitScreenSharingView() {
  videoRoomStore().setIsScreenShareViewExpandExpanded(false)
}
</script>
