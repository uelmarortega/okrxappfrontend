<template>
  <div class="h-screen flex flex-col">
    <Header />
    <div class="relative main-content grow">
      <Sidebar class="sidebar" />
      <div class="main-view">
        <RouterView />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Header from '@/components/LayoutComponents/Header/index.vue'
import Sidebar from '@/components/LayoutComponents/Sidebar/index.vue'
</script>
<style scoped lang="scss">
.main-content {
  .sidebar,
  .main-view {
    position: absolute;
    height: 100%;
  }

  .sidebar {
    width: 300px;
  }

  .main-view {
    left: 300px;
    right: 0;
    background-color: #f5f5f5;
  }
}
</style>
