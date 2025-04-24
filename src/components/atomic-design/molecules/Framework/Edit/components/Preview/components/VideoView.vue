<template>
  <video ref="video" controls muted autoplay class="relative h-full w-full object-scale-down bg-black-700/50 p-3" />
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref, type PropType } from 'vue';

// custom types
import type { File } from '@/types/File';

const props = defineProps({
  file: {
    type: Object as PropType<File>,
    required: true
  }
})

// refs
const video = ref<HTMLVideoElement>()

onMounted(() => {
  if (video.value) {
    video.value.src = props.file.temporary_url
  }
})
</script>