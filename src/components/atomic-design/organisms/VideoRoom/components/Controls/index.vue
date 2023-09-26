<template>
  <div class="rounded-t fixed bg-gray-900 z-20 bottom-[0px] left-[50%] translate-x-[-50%]">
    <div class="flex">
      <button class="text-danger p-3">
        <Fa :icon="['fal', 'headset']" />
      </button>
      <button class="text-danger p-3">
        <Fa :icon="['fal', 'video']" />
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { VideoRoom } from '@/types/VideoRoom/VideoRoom';

const props = defineProps({
  videoRoom: {
    type: Object as PropType<VideoRoom>,
    required: true
  }
})

// 
</script>