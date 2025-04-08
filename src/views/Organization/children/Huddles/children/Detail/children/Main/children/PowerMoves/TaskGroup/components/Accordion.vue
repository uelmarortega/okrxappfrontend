<template>
  <div class="shadow-md rounded">
    <div v-if="modelValue" class="px-4 py-3 bg-white dark:bg-black-900">
      <slot />
    </div>
  </div>
</template>

<script setup>
defineProps({
  modelValue: Boolean,
})
</script>
