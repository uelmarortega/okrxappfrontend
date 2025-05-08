<template>
  <video ref="video" controls muted autoplay class="relative h-full w-full object-scale-down bg-gray-100 p-3 dark:bg-black-800/50" />

  <div class="absolute-center" v-if="!video?.src">
    <Spinner color="purple" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { Spinner } from 'flowbite-vue';
import { onMounted, ref, type PropType } from 'vue';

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
    video.value.src = URL.createObjectURL(props.file)
  }
})
</script>