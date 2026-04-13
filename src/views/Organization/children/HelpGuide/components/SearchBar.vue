<template>
  <div class="p-3 border-b dark:border-b-gray-600">
    <input
      :value="modelValue"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      type="text"
      placeholder="Search help..."
      class="w-full text-sm text-gray-900 border rounded-md px-3 py-2 dark:bg-black-600 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary"
    />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: string
}>()

defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()
</script>
