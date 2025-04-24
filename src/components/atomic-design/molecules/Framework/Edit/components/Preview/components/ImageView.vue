<template>
  <img class="relative h-full w-full object-scale-down bg-black-700/50 p-3" :src="file.temporary_url">
</template>
<script setup lang="ts">
import type { File } from '@/types/File';
import { type PropType } from 'vue';

defineProps({
  file: {
    type: Object as PropType<File>,
    required: true
  }
})
</script>