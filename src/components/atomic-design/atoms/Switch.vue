<template>
  <label class="relative inline-flex items-center mb-4 cursor-pointer">
    <input type="checkbox" value="" :checked="checked" class="sr-only peer" :disabled="disabled" />
    <div
      class="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300"
    ></div>
    <span class="ml-3 text-base font-medium text-gray-900"><slot /></span>
  </label>
</template>

<script setup>
const pros = defineProps({
  checked: Boolean,
  disabled: Boolean
})
</script>
