<template>
  <div class="cursor-pointer" @click="selectBackground">
    <div class="relative w-[100px] h-[60px] border rounded mb-1 dark:border-gray-600" :class="{ 'ring-2 dark:ring-white dark:ring-1': isSelected }">
      <Fa
        class="text-lg text-danger absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
        v-if="background.value == null"
        :icon="['fal', 'ban']"
      />
      <img
        class="w-full h-full object-cover rounded"
        v-else-if="background.value == DefaultVirtualBackgrounds.systemBlur"
        src="/images/virtual-backgrounds/blur.svg"
      />
      <img
        class="w-full h-full object-cover rounded"
        v-else-if="background.value"
        :src="background.value"
      />
    </div>
    <div class="dark:text-black-400">
      {{ background.label }}
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import DefaultVirtualBackgrounds from '@/enum/modules/video_room/DefaultVirtualBackgrounds'
import { videoRoomStore } from '@/stores/video_room/video_room'
import { computed, type PropType } from 'vue'

const props = defineProps({
  background: {
    type: Object as PropType<{ value: DefaultVirtualBackgrounds | null; label: string }>,
    required: true
  }
})

// computed
const isSelected = computed(() => {
  if (!videoRoomStore().mediaDeviceManager?.isVirtualBackgroundEnabled) {
    return props.background.value == null
  }

  return props.background.value === videoRoomStore().mediaDeviceManager?.virtualBackground
})

// methods
function selectBackground() {
  if (props.background.value) {
    videoRoomStore().mediaDeviceManager?.setEnableVirtualBackground(true)
    videoRoomStore().mediaDeviceManager?.setVirtualBackground(props.background.value)
  } else {
    videoRoomStore().mediaDeviceManager?.setEnableVirtualBackground(false)
  }
}
</script>
