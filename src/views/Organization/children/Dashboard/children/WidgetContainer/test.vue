<template>
  <div class="widget-container">
    <div class="widget-header">
      <h3>{{ title }}</h3>
    </div>
    <div class="widget-content">
      <p>{{ content }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  title: string;
  content: string;
}>()
</script>

<style scoped>
.widget-container {
  background-color: #f4f4f4;
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 10px;
  margin-bottom: 10px;
}

.widget-header {
  margin-bottom: 5px;
}

.widget-content {
  font-size: 14px;
}
</style>