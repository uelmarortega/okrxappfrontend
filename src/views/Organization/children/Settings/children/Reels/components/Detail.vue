<template>
  <div>
    <div class="mb-1">
      <span class="inline-block bg-secondary text-white rounded p-1 dark:bg-primary">{{ humanReadableDuration }}</span>
    </div>
    <div class="mb-1">
      <span class="inline-block bg-light dark:bg-gray-600 dark:text-white text-muted rounded p-1 border">mp4</span>
    </div>
    <div class="mb-1">
      <span class="inline-block bg-light dark:bg-gray-600 dark:text-white text-muted rounded p-1 border">{{ humanReadableFileSize }}</span>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// composables
import useFile from '@/composables/utils/File/useFile';

// types
import type { Reel } from '@/types/Reel/Reel';

// stores
import { reelStore } from '@/stores/reel/reel';

const props = defineProps({
  reel: {
    type: Object as PropType<Reel>,
    required: true
  },
})

// computed
const storedReel = computed(() => reelStore().entries.find(i => i.reel_id === props.reel.reel_id))
const file = computed(() => storedReel.value?.files[0])
const humanReadableDuration = computed(() => {
  if (file.value) {
    return useFile().getHumanReadableDuration(file.value?.duration);
  }
  return
})
const humanReadableFileSize = computed(() => {
  if (file.value) {
    return useFile().getHumanReadableFileSize(file.value?.size);
  }
  return
})

</script>