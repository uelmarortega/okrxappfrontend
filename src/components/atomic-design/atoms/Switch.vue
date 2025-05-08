<template>
  <label class="relative inline-flex items-center cursor-pointer">
    <input type="checkbox" value="" class="sr-only peer" :checked="modelValue"
      @change="$emit('update:modelValue', $event.target.checked)" :disabled="disabled" />
    <div
      class="w-8 h-4 bg-gray-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-blue-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[3.5px] after:left-[5px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-[0.70rem] after:w-3 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 peer-disabled:bg-blue-700 peer-disabled:opacity-50 dark:bg-black-600">
    </div>
    <span class="ml-3 text-base font-medium text-gray-900 dark:text-black-400">
      <slot />
    </span>
  </label>
</template>

<script setup>
defineProps({
  label: {
    type: String
  },
  modelValue: {
    type: Boolean,
    required: true
  },
  disabled: {
    type: Boolean,
    default: false
  }
})
</script>
