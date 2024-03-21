<template>
  <div>
    <img :src="file.temporary_url" class="w-full">
  </div>
</template>
<script setup lang="ts">
import type { Framework } from '@/types/Framework/Framework';
import { computed, type PropType } from 'vue';

const props = defineProps({
  framework: {
    type: Object as PropType<Framework>,
    required: true
  }
})

// computed
const file = computed(() => props.framework.files[0])
</script>