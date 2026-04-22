<template>
  <div class="w-full min-w-0 cursor-pointer" @click="selectBackground">
    <div class="relative w-full border rounded mb-1 overflow-hidden dark:border-gray-600">
      <button
        v-if="deletable"
        v-tippy="{ content: 'Remove uploaded background', placement: 'top' }"
        type="button"
        class="absolute top-1 right-1 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-white/90 text-danger shadow-sm transition hover:bg-white dark:bg-black-700/90 dark:text-white"
        @click.stop="removeBackground"
      >
        <Fa :icon="['fal', 'trash-alt']" class="text-[10px]" />
      </button>
      <img class="w-full opacity-0" src="/images/virtual-backgrounds/go-team-2.png" />

      <div class="absolute w-full h-full top-0 left-0">
        <div v-if="showImageSkeleton" class="absolute inset-0 animate-pulse bg-gray-200 dark:bg-gray-400"></div>
        <Fa class="text-lg text-danger absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]"
          v-if="background.value == null" :icon="['fal', 'ban']" />
        <img class="w-full h-full object-cover rounded"
          v-else-if="background.value == DefaultVirtualBackgrounds.systemBlur"
          src="/images/virtual-backgrounds/blur.svg" />
        <img class="w-full h-full object-cover rounded" v-else-if="background.value" :src="background.value"
          :class="{ 'opacity-0': showImageSkeleton }" @load="handleImageLoad" @error="handleImageLoad" />
      </div>

      <div v-if="isSelected"
        class="pointer-events-none absolute inset-0 rounded border-2 border-blue-500 dark:border-white"></div>
    </div>
    <div class="flex items-center gap-1">
      <span v-if="background.isDefault" class="shrink-0 inline-flex items-center rounded bg-indigo-100 px-1 py-0.5 text-[9px] font-medium text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300">
        Default
      </span>
      <div v-tippy="{ content: background.label, placement: 'top' }" class="w-full truncate text-sm dark:text-black-400">
        {{ background.label }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
// @ts-ignore
import type { VirtualBackgroundOption } from '@/composables/utils/VideoRoom/useVirtualBackgrounds'
// @ts-ignore
import { saveUserSelectedBackground } from '@/composables/utils/VideoRoom/useVirtualBackgrounds'
// @ts-ignore
import DefaultVirtualBackgrounds from '@/enum/modules/video_room/DefaultVirtualBackgrounds'
// @ts-ignore
import { videoRoomStore } from '@/stores/video_room/video_room'
import { computed, ref, type PropType, watch } from 'vue'

const props = defineProps({
  background: {
    type: Object as PropType<VirtualBackgroundOption>,
    required: true
  },
  deletable: {
    type: Boolean,
    default: false
  }
})
const emits = defineEmits(['delete'])

// computed
const isSelected = computed(() => {
  if (!videoRoomStore().mediaDeviceManager?.isVirtualBackgroundEnabled) {
    return props.background.value == null
  }

  return props.background.value === videoRoomStore().mediaDeviceManager?.virtualBackground
})
const showImageSkeleton = computed(() => {
  return Boolean(props.background.isCustom && props.background.value && !isImageLoaded.value)
})

// state
const isImageLoaded = ref(true)
let previousValue: string | null = null

watch(
  () => [props.background.isCustom, props.background.value],
  () => {
    const currentValue = props.background.value
    if (currentValue !== previousValue) {
      isImageLoaded.value = !props.background.isCustom || !currentValue
      previousValue = currentValue ?? null
    }
  },
  { immediate: true }
)

// methods
function selectBackground() {
  if (props.background.value) {
    videoRoomStore().mediaDeviceManager?.setEnableVirtualBackground(true)
    videoRoomStore().mediaDeviceManager?.setVirtualBackground(props.background.value)
  } else {
    videoRoomStore().mediaDeviceManager?.setEnableVirtualBackground(false)
  }

  saveUserSelectedBackground(props.background.value)
}

function handleImageLoad() {
  isImageLoaded.value = true
}

function removeBackground() {
  emits('delete', props.background)
}
</script>
