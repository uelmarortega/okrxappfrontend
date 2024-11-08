<template>
  <div>
    <Info :retrospective="retrospective" />
    <NextSchedule :retrospective="retrospective" />
    <History :retrospective="retrospective" />
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import type { PropType } from 'vue';

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective';

// relative components
import Info from './components/Info.vue'
import NextSchedule from './components/NextSchedule/index.vue'
import History from './components/History/index.vue'

defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  },
})
</script>
