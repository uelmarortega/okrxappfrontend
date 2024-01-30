<template>
  <div ref="listVideoFeed">
    <PerfectScrollbar class="h-full w-full !absolute p-4 flex-col flex items-center justify-center">
      <VideoFeeds
        :video-room="videoRoom"
        :videoRoomUsers="videoRoomUsers"
        :displayableCount="exactDisplayableCount"
        :item-width="itemWidth"
        :item-height="itemHeight"
      />
    </PerfectScrollbar>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, onMounted, onUnmounted } from 'vue'

// types
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'

// store
import { videoRoomStore } from '@/stores/video_room/video_room'

// relative components
import VideoFeeds from '@/components/atomic-design/organisms/VideoRoom/components/FloatingVideoFeed/components/VideoFeeds/index.vue'

defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true
  }
})

// state
const maxHeight = ref(0)
const itemHeight = ref(200)
const itemWidth = ref(100)
const listVideoFeed = ref<HTMLElement>()

// computed
const videoRoomUsers = computed(() => videoRoomStore().mappedVideoRoomUsers)
const exactDisplayableCount = computed(() => {
  var max = Math.floor(maxHeight.value / itemHeight.value)

  return Math.min(max, videoRoomUsers.value.length)
})

// methods
function recalibrate() {
  const vh = Math.max(listVideoFeed.value?.clientHeight || 0)
  const vw = Math.max(listVideoFeed.value?.clientWidth || 0)

  maxHeight.value = vh - 50
  itemWidth.value = vw - 50
}

const resizeObserver = new ResizeObserver(() => recalibrate())
onMounted(() => {
  if (listVideoFeed.value) {
    resizeObserver.observe(listVideoFeed.value)
  }
})
onUnmounted(() => {
  if (listVideoFeed.value) {
    resizeObserver.unobserve(listVideoFeed.value)
  }
})
</script>
