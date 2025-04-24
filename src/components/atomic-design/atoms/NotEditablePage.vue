<template>
  <div class="absolute-center text-3xl" id="not-editable-page">
    <div class="text-center mb-3 text-warning">
      <FontAwesomeIcon :icon="['fal', 'lock']" class="text-[100px]" />
    </div>
    <div class="text-center">
      Action Unavailable
      <div class="text-sm text-gray-500 dark:text-black-400">
        The session is already completed and cannot be edited.
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
</script>