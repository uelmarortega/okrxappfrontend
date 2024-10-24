<template>
  <div class="absolute z-10 w-48 right-0 mt-1 p-2 bg-slate-900 border rounded shadow-lg">
    <span class="absolute flex h-3 w-3 right-2">
      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
      <slot name="icon" />
    </span>
    <p class="text-sm text-slate-200 w-[150px]">{{ description }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps({
  description: {
    type: String,
    required: true
  },
})
</script>