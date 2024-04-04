<template>
  <div>
    <div class="border-t border-gray-300">
      <ProgressDetail v-if="okrxDisplay.okrx" :okrx="okrxDisplay.okrx" :isLastMainGoal="isLastMainGoal" :showAll="showAll" />
    </div>

    <div v-for="(child) in okrxDisplay.children"
        :key="child.okrx_display_id" class="border-t border-gray-300">
      <ProgressDetail v-if="child.okrx" :okrx="child.okrx" />
    </div>
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType } from 'vue';
// types
import type { OkrxDisplay } from '@/types/Okrx/OkrxDisplay';

// relative components
import ProgressDetail from './components/ProgressDetail/index.vue'

defineProps({
  okrxDisplay: {
    type: Object as PropType<OkrxDisplay>,
    required: true
  },
  isLastMainGoal: {
    type: Boolean
  },
  showAll: {
    type: Boolean,
    default: false
  }
})
</script>
