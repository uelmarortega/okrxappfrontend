<template>
  <div class="mb-6">
    <h1 class="text-lg font-semibold text-gray-800 dark:text-white">
      {{ title }}
    </h1>
    <p class="text-base text-gray-600 dark:text-gray-400 mt-1">
      {{ subtitle }}
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps({
  title: {
    type: String,
    default: 'Deep Work Zone'
  },
  subtitle: {
    type: String,
    default: 'Track your flow state with real-time stats, rank progression, and detailed session insights.'
  }
})
</script>
