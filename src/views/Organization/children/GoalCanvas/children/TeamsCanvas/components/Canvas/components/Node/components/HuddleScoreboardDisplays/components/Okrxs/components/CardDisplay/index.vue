<template>
  <div class="border-b border-gray-300 ">
        <ProgressDetail :okrx="okrx" :isLastMainGoal="isLastMainGoal"  :showAll="showAll"/>
  </div>
</template>
<script setup lang="ts">
//npm
import { type PropType } from 'vue';
// types
import type { Okrx } from '@/types/Okrx/Okrx'

// relative components
import ProgressDetail from './components/ProgressDetail/index.vue'

 defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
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
