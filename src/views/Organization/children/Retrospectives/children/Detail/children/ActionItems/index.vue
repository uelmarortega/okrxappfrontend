<template>
  <div class="flex h-full">
    <TopVotedEntries class="flex-1" :retrospective="retrospective" />
    <ActionItems class="flex-1" :retrospective="retrospective" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// types
import type { Retrospective } from '@/types/Retrospective/Retrospective';

// relative components
import TopVotedEntries from './components/TopVotedEntries/index.vue';
import ActionItems from './components/ActionItems/index.vue';

defineProps({
  retrospective: {
    type: Object as PropType<Retrospective>,
    required: true
  }
})
</script>