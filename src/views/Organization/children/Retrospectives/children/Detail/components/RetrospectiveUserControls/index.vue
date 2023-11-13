<template>
  <div>
    <!--  -->
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue'

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective';

defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})
</script>