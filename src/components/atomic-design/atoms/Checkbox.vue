<template>
  <div class="flex items-center">
    <input
      id="default-checkbox"
      type="checkbox"
      value=""
      class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-300"
      :checked="checked"
      :disabled="disabled"
    />
    <label for="default-checkbox" class="ml-2 text-base text-gray-900 dark:text-gray-300"
      ><slot
    /></label>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  checked: Boolean,
  disabled: Boolean
})
</script>
