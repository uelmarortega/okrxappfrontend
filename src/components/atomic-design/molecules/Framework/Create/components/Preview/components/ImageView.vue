<template>
  <img class="relative h-full w-full object-scale-down bg-gray-500/50 p-3" :src="dataURL">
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