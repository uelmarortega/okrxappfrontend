<template>
  <div :class="{ 'being-dragged': isDragging }">
    <div ref="placeholders">
      <div v-show="placeholderPlacement == 'top'" class="top placeholder rounded z-50"></div>
      <div v-show="placeholderPlacement == 'bottom'" class="bottom placeholder rounded z-50"></div>
      <div v-show="placeholderPlacement == 'left'" class="left placeholder rounded z-50"></div>
      <div v-show="placeholderPlacement == 'right'" class="right placeholder rounded z-50"></div>
    </div>
    <div ref="dummy" class="fixed bg-gray-900 transition-all duration-300 z-10 rounded min-w-[114px]"
      style="display: none"></div>

    <div v-if="displayFloatingVideoFeed && videoRoomUsers.length > 0" ref="floatingVideoFeed"
      class="floating-video-feed fixed z-50 text-white" @mousedown="handleDragStart">
      <div class="controls flex bg-gray-900 rounded-t">
        <div class="ml-auto">
          <button @click="videoRoomStore().setFloatVideoFeedMinimized(true)" class="text-white px-2 hover:bg-gray-300/50"
            title="Minimize">
            <Fa :icon="['fas', 'window-minimize']" />
          </button>
        </div>
      </div>
      <div class="bg-gray-900 rounded shadow video-container">
        <VideoFeeds :video-room="videoRoom" :video-room-users="videoRoomUsers" :displayable-count="exactDisplayableCount"
          :is-horizontal="isHorizontal" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, ref, onMounted, onUnmounted, computed, watch, nextTick } from 'vue'

// types
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'

// composables
import useStyler from '@/composables/utils/HtmlElement/useStyler'

// relative components
import VideoFeeds from './components/VideoFeeds/index.vue'
import { videoRoomStore } from '@/stores/video_room/video_room'
import type RemoteFeed from '@/lib/WebRtc/Handles/RemoteFeed'
import RemoteFeedType from '@/enum/modules/video_room/RemoteFeedType'

const props = defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true
  },
  disableFloatingVideoFeedForUserIds: {
    type: Array as PropType<number[]>,
    required: true
  },
  isFloatingVideoFeedMinimizedIfNoVideo: {
    type: Boolean
  }
})

// state
const isMouseDown = ref(false)
const isDragging = ref(false)
const floatingVideoFeed = ref<HTMLElement>()
const placeholders = ref<HTMLElement>()
const dummy = ref<HTMLElement>()
const panelInitialPosition = ref({ x: 0, y: 0 })
const mouseInitialPosition = ref({ x: 0, y: 0 })
const placeholderPlacement = ref<'top' | 'bottom' | 'left' | 'right' | null>()
const isHorizontal = ref(false)
const placeholderLeft = ref(0)
const placeholderTop = ref(0)
const verticalPadding = ref(300)
const horizontalPadding = ref(500)
const maxHeight = ref(0)
const maxWidth = ref(0)
const itemHeight = ref(116)
const itemWidth = ref(116)
const savedCoordinates = ref<any>()
const displayFloatingVideoFeed = ref(true)

// computed
const videoRoomUsers = computed(() =>
  videoRoomStore().mappedVideoRoomUsers.filter(
    (i: any) => !props.disableFloatingVideoFeedForUserIds.includes(i.user_id)
  )
)
const isAnyVideoOn = computed(() => {
  return videoRoomUsers.value
    .find((i: { [x: string]: any, remote_feeds: RemoteFeed[] }) => i.remote_feeds.find(i => i.type === RemoteFeedType.Webcam) != null) != null ||
    videoRoomStore().webrtc?.mediaDeviceManager.isCameraEnabled
})
const isVideoFeedMinimized = computed(() => videoRoomStore().isFloatingVideoFeedMinimized)
const exactDisplayableCount = computed(() => {
  var max = 0
  if (isHorizontal.value) {
    max = Math.floor(maxWidth.value / itemWidth.value)
  } else {
    max = Math.floor(maxHeight.value / itemHeight.value)
  }

  return Math.min(max, videoRoomUsers.value.length)
})
const estimateDisplayableCount = computed(() => {
  var max = 0
  if (!isHorizontal.value) {
    max = Math.floor(maxWidth.value / itemWidth.value)
  } else {
    max = Math.floor(maxHeight.value / itemHeight.value)
  }

  return Math.min(max, videoRoomUsers.value.length)
})
const estimatedDimension = computed(() => {
  var margin = 0
  if (videoRoomUsers.value.length > estimateDisplayableCount.value) {
    margin = 66
  }

  if (!isHorizontal.value) {
    return {
      width: estimateDisplayableCount.value * itemWidth.value + margin,
      height: itemHeight.value
    }
  } else {
    return {
      height: estimateDisplayableCount.value * itemHeight.value + margin,
      width: itemWidth.value
    }
  }
})

// methods
function handleDragStart(e: any) {
  isMouseDown.value = true
  mouseInitialPosition.value = { x: e.x, y: e.y }
  panelInitialPosition.value = {
    x: floatingVideoFeed.value?.offsetLeft || 0,
    y: floatingVideoFeed.value?.offsetTop || 0
  }
  placeholderPlacement.value = null
}
function handleDragMove(e: any) {
  if (isMouseDown.value) {
    let x = e.x - mouseInitialPosition.value.x
    let y = e.y - mouseInitialPosition.value.y
    let top = panelInitialPosition.value.y + y
    let left = panelInitialPosition.value.x + x

    setIsDragging(x, y)

    const coordinates: any = positionFloatingVideoFeed(top, left)

    setPlaceholderPosition(
      coordinates.top,
      coordinates.left,
      coordinates.max_top,
      coordinates.max_left
    )
  }
}
function setIsDragging(x_difference: number, y_difference: number) {
  if (Math.abs(x_difference) > 10 || Math.abs(y_difference) > 10) {
    isDragging.value = true
  }
}
function positionFloatingVideoFeed(top: number, left: number) {
  if (floatingVideoFeed.value) {
    let max_top =
      document.documentElement.clientHeight - (floatingVideoFeed.value?.offsetHeight || 0)
    let max_left =
      document.documentElement.clientWidth - (floatingVideoFeed.value?.offsetWidth || 0)

    top = top >= max_top ? max_top : top < 0 ? 0 : top
    left = left >= max_left - 1 ? max_left : left < 0 ? 0 : left

    floatingVideoFeed.value!.style.top = `${top}px`
    floatingVideoFeed.value!.style.left = `${left}px`
    floatingVideoFeed.value!.style.right = 'unset'

    return {
      top,
      left,
      max_top,
      max_left
    }
  }
}
function handleDragEnd(ev: any) {
  if (isMouseDown.value) {
    if (ev) {
      ev.preventDefault()
    }

    isMouseDown.value = false
    isDragging.value = false

    if (placeholderPlacement.value) {
      var top = 0
      var left = 0
      switch (placeholderPlacement.value) {
        case 'top':
          left = placeholderLeft.value
          isHorizontal.value = true
          break
        case 'bottom':
          left = placeholderLeft.value
          isHorizontal.value = true
          top =
            document.documentElement.clientHeight -
            ((placeholders.value?.querySelector('.bottom') as HTMLElement).offsetHeight || 0) -
            20
          break
        case 'left':
          top = placeholderTop.value
          isHorizontal.value = false
          break
        case 'right':
          top = placeholderTop.value
          isHorizontal.value = false
          left =
            document.documentElement.clientWidth -
            ((placeholders.value?.querySelector('.right') as HTMLElement).offsetWidth || 0)
          break
      }

      floatingVideoFeed.value!.style.top = `${top}px`
      floatingVideoFeed.value!.style.left = `${left}px`
      floatingVideoFeed.value!.style.right = 'unset'

      placeholderPlacement.value = null
    }
  }
}
function setPlaceholderPosition(top: number, left: number, max_top: number, max_left: number) {
  if (!isHorizontal.value) {
    var estimated_width = estimatedDimension.value.width

    if (top < 20) {
      placeholderPlacement.value = 'top'
    } else if (top > max_top - 20) {
      placeholderPlacement.value = 'bottom'
    } else {
      placeholderPlacement.value = null
    }

    var _max_left = document.documentElement.clientWidth - estimated_width

    placeholderLeft.value = left >= _max_left - 1 ? _max_left : left < 0 ? 0 : left

    if (placeholderPlacement.value) {
      useStyler().setStyle(
        '.top, .bottom',
        {
          left: placeholderLeft.value + 'px',
          width: `${estimated_width}px`
        } as CSSStyleDeclaration,
        placeholders.value
      )
    }
  } else {
    var estimated_height = estimatedDimension.value.height

    if (left < 20) {
      placeholderPlacement.value = 'left'
    } else if (left > max_left - 20) {
      placeholderPlacement.value = 'right'
    } else {
      placeholderPlacement.value = null
    }

    var _max_top = document.documentElement.clientHeight - estimated_height

    placeholderTop.value = top >= _max_top - 1 ? _max_top : top < 0 ? 0 : top

    if (placeholderPlacement.value) {
      useStyler().setStyle(
        '.left, .right',
        {
          top: placeholderTop.value + 'px',
          height: `${estimated_height}px`
        } as CSSStyleDeclaration,
        placeholders.value
      )
    }
  }
}
function recalibrate() {
  const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0)
  const vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0)

  maxHeight.value = vh - verticalPadding.value
  maxWidth.value = vw - horizontalPadding.value
}
function setInitialPosition() {
  positionFloatingVideoFeed(64, 10)

  if (isVideoFeedMinimized.value) {
    minimize(true, true)
  }
}
function minimize(bool: boolean, dont_animate?: boolean) {
  if (bool) {
    const bounding_rect = floatingVideoFeed.value?.getBoundingClientRect()
    savedCoordinates.value = {
      top: bounding_rect?.y,
      left: bounding_rect?.x,
      height: bounding_rect?.height,
      width: bounding_rect?.width
    }
    displayFloatingVideoFeed.value = false

    const control = document.getElementById('minimized-floating-video-feed')
    if (control) {
      // set style to element
      if (dummy.value) {
        dummy.value.style.top = savedCoordinates.value.top + 'px'
        dummy.value.style.left = savedCoordinates.value.left + 'px'
        dummy.value.style.height = savedCoordinates.value.height + 'px'
        dummy.value.style.width = savedCoordinates.value.width + 'px'
        dummy.value.style.display = dont_animate ? 'none' : 'block'
        setTimeout(() => {
          // copy position from control element to dummy
          const bounding_rect = control.getBoundingClientRect()
          if (dummy.value) {
            dummy.value.style.top = bounding_rect.y + 'px'
            dummy.value.style.left = bounding_rect.x + 'px'
            dummy.value.style.height = bounding_rect.height + 'px'
            dummy.value.style.width = bounding_rect.width + 'px'
          }
        }, 100)
      }
    }
  } else {
    if (dummy.value) {
      dummy.value.style.display = dont_animate ? 'none' : 'block'
      setTimeout(() => {
        if (dummy.value) {
          dummy.value.style.top = savedCoordinates.value.top + 'px'
          dummy.value.style.left = savedCoordinates.value.left + 'px'
          dummy.value.style.height = savedCoordinates.value.height + 'px'
          dummy.value.style.width = savedCoordinates.value.width + 'px'

          setTimeout(() => {
            if (dummy.value) {
              dummy.value.style.display = 'none'
              displayFloatingVideoFeed.value = true
              nextTick(() => {
                floatingVideoFeed.value!.style.top = savedCoordinates.value.top + 'px'
                floatingVideoFeed.value!.style.left = savedCoordinates.value.left + 'px'
              })
            }
          }, 500)
        }
      }, 100)
    }
  }
}

const resizeObserver = new ResizeObserver(() => recalibrate())
onMounted(() => {
  document.addEventListener('mousemove', handleDragMove)
  document.addEventListener('mouseup', handleDragEnd)

  resizeObserver.observe(document.documentElement)
  setInitialPosition()
  
  if (props.isFloatingVideoFeedMinimizedIfNoVideo) {
    if (isVideoFeedMinimized.value === null) {
      minimize(!isAnyVideoOn.value, true)
    }
  }
})
onUnmounted(() => {
  document.removeEventListener('mousemove', handleDragMove)
  document.removeEventListener('mouseup', handleDragEnd)

  resizeObserver.unobserve(document.documentElement)
})
watch(
  () => isVideoFeedMinimized.value,
  (value) => {
    if (value !== null) {
      minimize(value)
    }
  }
)

watch(
  () => isAnyVideoOn.value,
  (value) => {
    if (isVideoFeedMinimized.value === null) {
      minimize(!value, true)
    }
  },
)
</script>
<style scoped lang="scss">
.being-dragged {
  &::after {
    content: '';
    position: fixed;
    z-index: 1041;
    height: 100%;
    width: 100%;
    top: 0px;
    left: 0px;
  }
}

.floating-video-feed {
  user-select: none;

  .controls {
    opacity: 0;
  }

  &:hover {
    .video-container {
      border-top-left-radius: 0px;
      border-top-right-radius: 0px;
    }

    .controls {
      opacity: 1;
    }
  }
}

.placeholder {
  position: fixed;
  background: #2d8fff3b;
  border: 1px solid var(--primary);

  &.top,
  &.bottom {
    height: 116px;
    width: 116px;
    left: 0px;
  }

  &.left,
  &.right {
    width: 116px;
    height: 116px;
    top: 0px;
  }

  &.top {
    top: 0px;
  }

  &.left {
    left: 0px;
  }

  &.right {
    right: 0px;
  }

  &.bottom {
    bottom: 0px;
  }
}
</style>
