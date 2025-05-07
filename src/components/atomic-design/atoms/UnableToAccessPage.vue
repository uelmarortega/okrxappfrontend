<template>
  <div class="absolute-center text-3xl" id="unable-to-access-page">
    <div class="text-center mb-3 text-warning">
      <FontAwesomeIcon :icon="['fal', 'triangle-exclamation']" class="text-[100px]" />
    </div>
    <div class="text-center dark:text-black-400">
      {{ title }}
      <div class="text-sm text-gray-500 dark:text-black-400">
        {{ description }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

defineProps({
  title: {
    type: String,
    default: "Page Not Found"
  },
  description: {
    type: String,
    default: "You might not have access to this page or it might have been deleted."
  },
})
</script>