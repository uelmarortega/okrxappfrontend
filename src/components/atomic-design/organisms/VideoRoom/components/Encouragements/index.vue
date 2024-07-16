<template>
  <Teleport to="body">
    <div v-if="isShowEmojis">
      <TransitionGroup name="slide-fade">
        <Encouragement
          :encouragement="encouragement"
          :left="getRandomLeft(index)"
          v-for="(encouragement, index) in encouragements"
          :key="encouragement.id"
        />
      </TransitionGroup>
    </div>
  </Teleport>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, watch } from 'vue'

// store
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom'

// relative components
import Encouragement from './components/Encouragement.vue'
import { videoRoomStore } from '@/stores/video_room/video_room'

const props = defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true
  }
})

// computed
const isShowEmojis = computed(() => {
  return !videoRoomStore().isScreenShareViewExpand
})
const encouragements = computed(() =>
  videoRoomStore().broadcastedDataEntries.filter((i) => i.type == 'encouragement_emoji' && i.video_room_id == props.videoRoom.video_room_id )
)

// methods
function getRandomLeft(index: number) {
  if (index == 0) {
    return 50
  } else if (index % 2 == 0) {
    return getRandomArbitrary(1, 4) * 10
  } else {
    return getRandomArbitrary(6, 9) * 10
  }
}

function getRandomArbitrary(min: number, max: number) {
  return Math.random() * (max - min) + min
}

watch(
  () => encouragements.value,
  () => {
    console.log(encouragements.value)
    console.log(props.videoRoom)
  }
)
</script>
<style lang="scss" scoped>
/*
  Enter and leave animations can use different
  durations and timing functions.
*/
.slide-fade-enter-active {
  transition: all 500ms ease-out;
  animation: bounce-in 0.5s;
}

.slide-fade-leave-active {
  top: 50%;
  transition: all 0.8s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-leave-to {
  position: fixed;
  transform: translateY(20px);
  top: 50%;
  opacity: 0;
}

@keyframes bounce-in {
  0% {
    top: 100%;
  }
  70% {
    top: 48%;
  }
  100% {
    top: 50%;
  }
}
</style>
