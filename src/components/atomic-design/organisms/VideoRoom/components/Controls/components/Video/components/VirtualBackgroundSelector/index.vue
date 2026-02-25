<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="isVisible"
        @click="isVisible = false"
        class="fixed z-50 bg-gray-950/50 h-full w-full top-0 left-0 dark:bg-black-800/50"
      ></div>
    </Transition>
    <Transition name="slide">
      <div v-if="isVisible" class="fixed h-full w-[360px] bg-white shadow right-0 top-0 z-50 dark:bg-black-700">
        <div class="flex justify-between items-center mb-5 border-b p-4 dark:border-b-gray-600">
          <div class="text-lg font-bold dark:text-white">Change Background</div>
          <div class="cursor-pointer dark:text-black-400 dark:hover:text-white" @click="isVisible = false">
            <Fa :icon="['fal', 'times']" />
          </div>
        </div>
        <div class="p-4">
          <VideoFeed
            :video-room-user="videoRoomStore().authVideoRoomUser"
            class="h-[220px] w-[330px] mb-5"
          />

          <div class="mb-3 dark:text-black-400">Select a background</div>
          <BackgroundItem
            class="inline-block mr-2 mb-4"
            :background="background"
            v-for="background in virtualBackgrounds"
            :key="background.label"
          />
        </div>
      </div>
    </Transition>
    <div></div>
  </Teleport>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, computed } from 'vue'

// enums
import DefaultVirtualBackgrounds from '@/enum/modules/video_room/DefaultVirtualBackgrounds'

// relative components
import BackgroundItem from './components/BackgroundItem.vue'
import VideoFeed from '../../../../../VideoFeed/index.vue'
import { videoRoomStore } from '@/stores/video_room/video_room'

const virtualBackgrounds = computed(() => {
  return [
    { value: null, label: 'None' },
    { value: DefaultVirtualBackgrounds.systemBlur, label: 'Blur' },
    { value: DefaultVirtualBackgrounds.goTeam1, label: 'GoTeam 1' },
    { value: DefaultVirtualBackgrounds.goTeam2, label: 'GoTeam 2' },
    { value: DefaultVirtualBackgrounds.multiplai1, label: 'Multiplai 1' },
    { value: DefaultVirtualBackgrounds.multiplai2, label: 'Multiplai 2' },
    { value: DefaultVirtualBackgrounds.homeOffice, label: 'Home Office' }
  ]
})

// state
const isVisible = ref(false)

// methods
function show() {
  isVisible.value = true
}

defineExpose({
  show
})
</script>
<style scoped lang="scss">
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/*
  Enter and leave animations can use different
  durations and timing functions.
*/
.slide-enter-active {
  transition: all 0.3s ease-out;
}

.slide-leave-active {
  transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(20px);
  opacity: 0;
}
</style>
