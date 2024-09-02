<template>
  <div>
    <ActivityLogs />
    <ActivityLogs />
  </div>
</template>


<script setup lang="ts">
// npm dependencies
import { ref, computed, type PropType, onMounted } from 'vue'

// common components
import ActivityLogs from '@/components/atomic-design/molecules/ActivityLogs/index.vue'

</script>