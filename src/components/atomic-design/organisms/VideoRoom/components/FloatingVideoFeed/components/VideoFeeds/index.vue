<template>
  <div class="text-white" :class="{ 'flex items-center': isHorizontal }">
    <div class="relative z-10" v-if="isPaginated">
      <button
        @click="showPrevious"
        :disabled="!canGoPrevious"
        class="active:ring-2 p-1 rounded w-full"
        :class="isHorizontal ? 'h-[116px] p-3' : 'w-[116px]'"
      >
        <Fa :icon="['fal', isHorizontal ? 'chevron-left' : 'chevron-up']" />
      </button>
    </div>
    <div
      class="border border-gray-950 rounded"
      :style="{ height: itemHeight + 'px', width: itemWidth + 'px' }"
      v-for="item in displayableItems"
      :key="item.video_room_user_id"
    >
      <VideoFeed class="w-full h-full" :video-room-user="item" />
    </div>
    <div v-if="isPaginated">
      <button
        @click="showNext"
        :disabled="!canGoNext"
        class="active:ring-2 p-2 rounded w-full"
        :class="isHorizontal ? 'h-[116px] p-3' : 'w-[116px]'"
      >
        <Fa :icon="['fal', isHorizontal ? 'chevron-right' : 'chevron-down']" />
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType } from 'vue'

// types
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'
import type { VideoRoomUser } from '@/types/VideoRoom/VideoRoomUser'

// relative components
import VideoFeed from '@/components/atomic-design/organisms/VideoRoom/components/VideoFeed/index.vue'
import { videoRoomStore } from '@/stores/video_room/video_room'

const props = defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true
  },
  displayableCount: {
    type: Number,
    required: true
  },
  isHorizontal: {
    type: Boolean
  },
  itemHeight: {
    type: Number,
    default: 116
  },
  itemWidth: {
    type: Number,
    default: 116
  }
})

// state
const currentStartIndex = ref(0)

// computed
const videoRoomUsers = computed(() => videoRoomStore().mappedVideoRoomUsers)
const sortedSpeakers = computed(() => {
  let items: VideoRoomUser[] = []
  if (videoRoomStore().authVideoRoomUser) {
    items = [videoRoomStore().authVideoRoomUser]
  }

  return items.concat(videoRoomStore().sortedSpeakers)
})
const displayableItems = computed(() => {
  if (props.displayableCount > sortedSpeakers.value.length) {
    return sortedSpeakers.value
  } else {
    return sortedSpeakers.value.slice(
      currentStartIndex.value,
      props.displayableCount + currentStartIndex.value
    )
  }
})
const isPaginated = computed(() => {
  return sortedSpeakers.value.length > props.displayableCount
})
const canGoNext = computed(() => {
  return displayableItems.value.length + currentStartIndex.value < videoRoomUsers.value.length
})
const canGoPrevious = computed(() => {
  return currentStartIndex.value > 0
})

// functions
function showNext() {
  if (canGoNext.value) {
    currentStartIndex.value++
  }
}
function showPrevious() {
  if (canGoPrevious.value) {
    currentStartIndex.value--
  }
}
</script>
