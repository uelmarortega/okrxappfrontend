<template>
    <div>
      <div class="relative">
        <div class="absolute top-[50%] translate-y-[-50%]">
          <XFactorIcon v-tippy="'XFactor'" />
        </div>
        <div class="pl-8 py-2" > {{ okrx.xfactor_statement }}</div>
      </div>
    </div>
  </template>
  <script setup lang="ts">
  // npm dependencies
  import { type PropType } from 'vue'
  
  
  // types
  import type { Okrx } from '@/types/Okrx/Okrx'
  
  // common components
  import XFactorIcon from '@/components/atomic-design/atoms/icons/okrx/XFactor.vue'
  
  defineProps({
    okrx: {
      type: Object as PropType<Okrx>,
      required: true
    }
  })
  
  </script>