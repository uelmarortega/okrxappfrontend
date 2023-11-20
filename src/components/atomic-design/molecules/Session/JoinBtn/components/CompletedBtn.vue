<template>
  <div>
    <span class="text-success bg-gray-100 rounded px-3 py-2 font-semibold mr-2">Completed</span>
  </div>
</template>
<script setup lang="ts">
defineProps({
  sessionableId: {
    type: Number,
    required: true
  },
  sessionableType: {
    type: String,
    required: true
  }
})
</script>
