<template>
  <div class="h-screen flex flex-col">
    <div v-if="isVersionIndicatorVisible" class="bg-danger flex p-3 text-white items-center">
      <div>
        <Fa :icon="['fal', 'triangle-exclamation']" class="text-[20px]" />
      </div>
      <div class="text-lg border-r px-3">
        Alpha <span class="text-sm">
          Version
        </span>
      </div>
      <div class="px-3 text-sm">
        This version of OKRx.app is for testing purposes only. Please do not use this version for actual work. The <b>stable version</b> is projected to be released at the end of December 2023..
      </div>
      <div class="ml-auto cursor-pointer">
        <Fa :icon="['fal', 'times']" class="text-[20px]" @click="isVersionIndicatorVisible = false" />
      </div>
    </div>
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
import { ref } from 'vue';

// components
import Header from '@/components/LayoutComponents/Header/index.vue'
import Sidebar from '@/components/LayoutComponents/Sidebar/index.vue'
import CustomMultipane from '@/components/LayoutComponents/CustomMultipane.vue'

const isVersionIndicatorVisible = ref(true)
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
