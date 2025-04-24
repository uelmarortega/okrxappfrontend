<template>
  <Teleport to="body">
    <div
      ref="floatingVideoFeed"
      @mousedown="handleDragStart"
      class="fixed top-1 left-1 z-50 w-[250px] bg-gray-900 rounded shadow-xl border"
    >
      <VideoPlayer
        class="rounded"
        :video-feed="remoteFeed"
        :is-self="isSelf"
        :type="RemoteFeedType.ScreenShare"
        @loaded="onLoaded"
      />

      <div
        class="absolute w-full h-full top-0 left-0 z-10 flex items-center text-white bg-gray-900/50 rounded"
      >
        <div v-if="isSelf" class="mx-auto text-center">
          <div class="mb-2">You are currently sharing your screen.</div>
          <Button @click="stopScreenShare"> Stop Screen Share </Button>
        </div>
        <div v-else-if="user" class="mx-auto text-center">
          <div class="mb-2">
            {{ user.profile?.first_name }} is currently sharing his/her screen.
          </div>
          <Button @click="expandScreenShareView">
            <Fa :icon="['fal', 'up-right-and-down-left-from-center']" class="mr-2" />
            Expand Screen Share
          </Button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref, type PropType, onMounted } from 'vue'
import { Button } from 'flowbite-vue'

// lib
import RemoteFeed from '@/lib/WebRtc/Handles/RemoteFeed'

// store
import { videoRoomStore } from '@/stores/video_room/video_room'

// types
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'

// enum
import RemoteFeedType from '@/enum/modules/video_room/RemoteFeedType'

// relative components
import VideoPlayer from '../../../../VideoFeed/components/VideoPlayer.vue'
import { userStore } from '@/stores/user'

const props = defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true
  },
  remoteFeed: {
    type: Object as PropType<RemoteFeed>
  }
})

// state
const floatingVideoFeed = ref<HTMLElement>()
const isMouseDown = ref(false)
const isDragging = ref(false)
const panelInitialPosition = ref({ x: 0, y: 0 })
const mouseInitialPosition = ref({ x: 0, y: 0 })

// computed
const webrtc = computed(() => videoRoomStore().webrtc)
const isSelf = computed(() => webrtc.value?.screenShareHandle?.isActive)
const user = computed(() => userStore().entries.find((i) => i.user_id == props.remoteFeed?.userId))

// methods
function handleDragStart(e: any) {
  isMouseDown.value = true
  mouseInitialPosition.value = { x: e.x, y: e.y }
  panelInitialPosition.value = {
    x: floatingVideoFeed.value?.offsetLeft || 0,
    y: floatingVideoFeed.value?.offsetTop || 0
  }
}

function handleDragMove(e: any) {
  if (isMouseDown.value) {
    let x = e.x - mouseInitialPosition.value.x
    let y = e.y - mouseInitialPosition.value.y
    let top = panelInitialPosition.value.y + y
    let left = panelInitialPosition.value.x + x

    setIsDragging(x, y)

    positionFloatingVideoFeed(top, left)
  }
}

function positionFloatingVideoFeed(top: number, left: number) {
  let max_top = document.documentElement.clientHeight - (floatingVideoFeed.value?.offsetHeight || 0)
  let max_left = document.documentElement.clientWidth - (floatingVideoFeed.value?.offsetWidth || 0)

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

function setIsDragging(x_difference: number, y_difference: number) {
  if (Math.abs(x_difference) > 10 || Math.abs(y_difference) > 10) {
    isDragging.value = true
  }
}

function handleDragEnd(ev: any) {
  if (isMouseDown.value) {
    if (ev) {
      ev.preventDefault()
    }

    isMouseDown.value = false
    isDragging.value = false
  }
}

function stopScreenShare() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'Stop sharing your screen.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return videoRoomStore().webrtc?.screenShareHandle?.destroy()
    }
  }).then((result) => {
    if (result.isConfirmed) {
      //
    }
  })
}

function expandScreenShareView() {
  videoRoomStore().setIsScreenShareViewExpandExpanded(true)
}

function onLoaded() {
  positionFloatingVideoFeed(
    floatingVideoFeed.value?.offsetTop || 0,
    floatingVideoFeed.value?.offsetLeft || 0
  )
}

onMounted(() => {
  document.addEventListener('mousemove', handleDragMove)
  document.addEventListener('mouseup', handleDragEnd)

  positionFloatingVideoFeed(
    document.documentElement.clientHeight,
    document.documentElement.clientWidth
  )
})
</script>
