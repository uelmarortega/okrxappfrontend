<template>
  <div class="flex items-center">
    <ImageContainer class="bg-white me-3 border rounded" contain height="42px" width="42px" :src="organization.brand" />
    <div
      class="flex-1 font-medium text-ellipsis whitespace-nowrap overflow-hidden text-left dark:text-black-400 dark:hover:text-white">
      {{ organization.name }}
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import type { PropType } from 'vue'

// common components
import ImageContainer from '@/components/atomic-design/molecules/ImageContainer.vue'

defineProps({
  organization: {
    type: Object,
    required: true
  },
  user: {
    type: Object as PropType<any>,
    required: true
  }
})
</script>
