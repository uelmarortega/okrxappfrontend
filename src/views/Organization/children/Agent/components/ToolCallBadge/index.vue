<template>
  <div class="flex items-center gap-2 px-3 py-2 rounded-lg bg-purple-50 dark:bg-black-700 text-purple-700 dark:text-purple-300 text-sm w-fit animate-pulse">
    <svg class="w-4 h-4 shrink-0 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
    </svg>
    <span class="font-medium">Calling <span class="font-semibold">{{ toolName }}</span>…</span>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import type { PropType } from 'vue'

defineProps({
  toolName: {
    type: String as PropType<string>,
    required: true,
  },
})
</script>
