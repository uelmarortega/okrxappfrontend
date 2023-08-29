<template>
  <div class="flex items-center">
    <input
      id="default-radio"
      type="radio"
      value=""
      name="default-radio"
      class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
      :checked="checked"
      :disabled="disabled"
    />

    <label for="default-radio" class="ml-2 text-base text-gray-900 dark:text-gray-300"
      ><slot
    /></label>
  </div>
</template>

<script setup>
const pros = defineProps({
  checked: Boolean,
  disabled: Boolean
})
</script>
