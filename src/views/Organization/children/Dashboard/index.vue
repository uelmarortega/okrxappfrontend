<template>
  <!-- add available permission for dashboard soon -->
  <div style="min-width: 1280px">
    <router-view />
    <RealtimeApi />
  </div>
</template>
<script setup lang="ts">
// common components
import RealtimeApi from '@/components/atomic-design/organisms/RealtimeApi/index.vue'
</script>