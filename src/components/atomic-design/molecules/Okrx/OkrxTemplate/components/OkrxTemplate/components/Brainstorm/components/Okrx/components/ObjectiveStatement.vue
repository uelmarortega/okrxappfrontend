<template>
    <div class="relative dark:bg-black-800 dark:text-white">
      <div class="absolute top-[50%] translate-y-[-50%] left-[7px]">
        <ObjectiveIcon v-tippy="'Objective'" />
      </div>
      <div :class="inputClass" class="pl-8 py-2" > {{ okrx.objective_statement }}</div>
    </div>
  </template>
  <script setup lang="ts">
  // npm dependencies
  import { type PropType } from 'vue'
  
  // types
  import type { Okrx } from '@/types/Okrx/Okrx'
  
  // common components
  import ObjectiveIcon from '@/components/atomic-design/atoms/icons/okrx/Objective.vue'
  
  defineProps({
    okrx: {
      type: Object as PropType<Okrx>,
      required: true
    },
    inputClass: {
      type: String,
      default: ''
    },
    isKeyResultVisible: {
      type: Boolean
    },
    isXFactorsVisible: {
      type: Boolean
    }
  })
  
  </script>