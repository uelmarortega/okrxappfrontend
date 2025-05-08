<template>
    <div class="relative dark:bg-gray-700 dark:text-white">
      <div class="absolute top-[50%] translate-y-[-50%] left-2 ">
        <KeyResultIcon v-tippy="'Key Result'" />
      </div>
      <div class="pl-8 py-2" > {{ okrx.key_result_statement }}</div>
    </div>
  </template>
  <script setup lang="ts">
  // npm dependencies
  import { type PropType } from 'vue'
  
  // types
  import type { Okrx } from '@/types/Okrx/Okrx'
  
  // common components
  import KeyResultIcon from '@/components/atomic-design/atoms/icons/okrx/KeyResult.vue'
  
  
  defineProps({
    okrx: {
      type: Object as PropType<Okrx>,
      required: true
    }
  })
  
  </script>
