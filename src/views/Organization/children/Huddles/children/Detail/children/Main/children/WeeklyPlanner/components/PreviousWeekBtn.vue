<template>
  <button class="previous-week-btn bg-white border-r" @click="$emit('navigate')">
    <Fa :icon="['fal', 'chevron-left']" />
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
    .btn {
        position: relative;
        width: 100%;
        height: 100%;
        z-index: 2;
    }
}
</style>