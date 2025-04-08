<template>
  <button class="previous-week-btn bg-white border-r border-b dark:bg-black-800 dark:border-r-gray-600 dark:border-b-gray-600" @click="$emit('navigate')">
    <Fa :icon="['fal', 'chevron-left']" class="dark:text-white" />
  </button>
</template>
<script setup lang="ts">
// 
</script>
<style lang="scss" scoped>
.previous-week-btn {
  position: absolute;
  height: 37px;
  width: 30px;
  left: 0px;
  z-index: 2;
}
</style>