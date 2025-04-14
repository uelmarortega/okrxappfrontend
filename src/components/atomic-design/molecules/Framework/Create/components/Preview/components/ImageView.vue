<template>
  <img class="relative h-full w-full object-scale-down bg-gray-100 p-3 dark:bg-black-800/50" :src="dataURL">
</template>
<script setup lang="ts">
import { ref, watch, type PropType } from 'vue';

const props = defineProps({
  file: {
    type: Object as PropType<File>,
    required: true
  }
})

// refs
const dataURL = ref()

watch(() => props.file, () => {
  const reader = new FileReader();
  reader.readAsDataURL(props.file);
  reader.onload = () => {
    dataURL.value = reader.result
  };
}, { immediate: true })
</script>