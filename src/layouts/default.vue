<template>
  <div class="h-screen flex flex-col">
    <Header />

    <div class="grow relative">
      <CustomMultipane>
        <template v-slot:sidebar="{ isMinimized }">
          <Sidebar class="sidebar" :isMinimized="isMinimized" />
        </template>
        <router-view class="h-full" />
      </CustomMultipane>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
// import { ref } from 'vue';

// components
import Header from '@/components/LayoutComponents/Header/index.vue'
import Sidebar from '@/components/LayoutComponents/Sidebar/index.vue'
import CustomMultipane from '@/components/LayoutComponents/CustomMultipane.vue'

// const isVersionIndicatorVisible = ref(true)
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
