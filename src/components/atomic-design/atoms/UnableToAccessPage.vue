<template>
  <div class="absolute-center text-3xl" id="unable-to-access-page">
    <div class="text-center mb-3 text-warning">
      <FontAwesomeIcon :icon="['fal', 'triangle-exclamation']" class="text-[100px]" />
    </div>
    <div class="text-center">
      Page Not Found
      <div class="text-sm text-gray-500">
        {{ description }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

defineProps({
  description: {
    type: String,
    default: "You might not have access to this page or it might have been deleted."
  },
})
</script>