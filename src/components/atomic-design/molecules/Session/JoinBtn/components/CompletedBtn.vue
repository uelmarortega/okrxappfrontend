<template>
  <div>
    <button
      class="mr-2 whitespace-nowrap py-[0.30rem] px-[0.6rem] text-[12px] w-full border border-primary text-primary focus:ring-blue-300 focus:outline-none focus:ring-2 rounded text-center">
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
