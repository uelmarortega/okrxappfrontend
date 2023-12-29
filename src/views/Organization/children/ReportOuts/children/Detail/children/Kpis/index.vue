<template>
  <div>Kpis</div>
</template>
<script setup lang="ts">
import type { ReportOut } from '@/types/ReportOut/ReportOut';
import { computed, type PropType } from 'vue';

const props = defineProps({
  reportOut: {
    type: Object as PropType<ReportOut>,
    required: true
  },
})

// computed
const huddle = computed(() => {
  // if
  return
})
</script>