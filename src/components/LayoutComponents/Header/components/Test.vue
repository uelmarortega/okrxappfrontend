<template>
  <div></div>
</template>
<script setup lang="ts">
import { onMounted } from 'vue';

onMounted(() => {
  const form = new Form({
    ai_insightable_id: 123541,
    ai_insightable_type: 'session',
  })
  form.post(`${import.meta.env.VITE_BACKEND_URL}/api/ai_insights/generate`)
  .then
})
</script>