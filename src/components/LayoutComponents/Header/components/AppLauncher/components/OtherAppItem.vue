<template>
  <div class="flex items-center">
    <ImageContainer class="bg-white me-3 border rounded-lg" contain height="42px" width="42px" :src="app.icon ?? undefined" />
    <div class="flex-1 overflow-hidden">
      <div
        class="font-medium text-ellipsis whitespace-nowrap overflow-hidden text-left dark:text-black-400 dark:group-hover:text-white">
        {{ app.name }}
      </div>
      <div
        class="text-xs text-gray-500 text-ellipsis whitespace-nowrap overflow-hidden text-left dark:text-black-500">
        {{ app.description }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import type { PropType } from 'vue'

// common components
import ImageContainer from '@/components/atomic-design/molecules/ImageContainer.vue'

// types
import type { OtherApp } from '@/stores/other_app_navigation'

defineProps({
  app: {
    type: Object as PropType<OtherApp>,
    required: true
  }
})
</script>
