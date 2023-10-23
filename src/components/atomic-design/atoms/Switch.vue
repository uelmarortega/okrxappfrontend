<template>
  <label class="relative inline-flex items-center cursor-pointer">
    <input type="checkbox" :checked="checked" value="" class="sr-only peer" :disabled="disabled" />
    <div
      class="w-8 h-4 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300"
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
