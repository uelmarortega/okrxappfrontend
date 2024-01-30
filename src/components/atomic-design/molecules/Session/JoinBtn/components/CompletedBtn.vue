<template>
  <div>
    <div class="__completed __report-status">
      <Fa class="mr-2" :icon="['fal', 'circle-check']" />
      Completed
    </div>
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


<style lang="scss" scoped>
.__report-status {
  padding: 0.15rem 0.5rem;
  border-radius: 3px;
  text-align: center;
  text-transform: capitalize;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;

  &.__completed {
    color: #1560f6;
    border: 1px solid #1560f6;
    background-color: #1560f633;
  }
}
</style>
