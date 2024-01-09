<template>
  <div>
    <button
      class="mr-2 whitespace-nowrap py-1 px-2 text-12 border border-success text-success focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center">
      <Fa class="mr-2" :icon="['fal', 'circle-check']" />
      Completed
    </button>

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
