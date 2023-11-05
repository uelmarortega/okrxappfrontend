<template>
  <video :class="identifierClass" class="min-w-[50px] min-h-[50px]" ref="videoElement" autoplay />
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, watch, ref, onUnmounted, onMounted } from 'vue'

// types
import type RemoteFeed from '@/lib/WebRtc/Handles/RemoteFeed'
import { videoRoomStore } from '@/stores/video_room/video_room'
import RemoteFeedType from '@/enum/modules/video_room/RemoteFeedType'

const props = defineProps({
  videoFeed: {
    type: Object as PropType<RemoteFeed>,
    required: false
  },
  isSelf: {
    type: Boolean
  },
  type: {
    type: String,
    default: RemoteFeedType.Webcam
  }
})

const emits = defineEmits(['loaded'])

// state
const videoElement = ref<HTMLVideoElement>()

// computed
const identifierClass = computed(() => {
  if (!props.isSelf) {
    return `video-feed-${props.videoFeed?.id}`
  }

  return ''
})
const videoStream = computed(() => {
  if (props.isSelf) {
    switch (props.type) {
      case RemoteFeedType.Webcam:
        return videoRoomStore().webrtc?.videoHandle?.videoStream.merger?.result
      case RemoteFeedType.ScreenShare:
        return videoRoomStore().webrtc?.screenShareHandle?.screenStream?.rawStream
    }
  }

  return props.videoFeed?.stream
})

// functions
function connect() {
  if (props.videoFeed && !props.videoFeed.handle && !props.isSelf) {
    props.videoFeed.connect()
  }
}
function disconnect() {
  // disconnect only if there are no other display of this video feed by using the identifierClass
  if (
    props.videoFeed &&
    !props.videoFeed.handle &&
    !props.isSelf &&
    document.getElementsByClassName(identifierClass.value).length == 1
  ) {
    props.videoFeed.disconnect()
  }
}
function setVideoElement() {
  if (videoElement.value && videoStream.value) {
    videoElement.value.srcObject = videoStream.value
  }
}

watch(
  () => videoStream.value,
  () => {
    setVideoElement()
  },
  { immediate: true }
)

onMounted(() => {
  connect()
  setVideoElement()

  if (videoElement.value) {
    videoElement.value.onloadeddata = () => {
      emits('loaded')
    }
  }
})

watch(
  () => props.videoFeed,
  () => {
    // connect()
  }
)

onUnmounted(() => {
  if (videoElement.value) {
    videoElement.value.pause()
    videoElement.value.srcObject = null
    videoElement.value.load()
  }

  disconnect()
})
</script>
