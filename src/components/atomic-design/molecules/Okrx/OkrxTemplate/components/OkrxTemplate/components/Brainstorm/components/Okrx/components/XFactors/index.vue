<template>
    <div class="pl-2 pt-3 pb-3 xfactors" :class="{ 'readonly': readOnly }" :style="{ opacity:'1' }">
      <div v-for="xFactor in xFactors" :key="xFactor.okrx_id">
        <xFactorVue :okrx="xFactor" />
      </div>
    </div>
  </template>
  <script setup lang="ts">
  // relative components
  import xFactorVue from './components/XFactor.vue'
  import {  type PropType } from 'vue'
  import type { Okrx } from '@/types/Okrx/Okrx'
  
  defineProps({
    parentId: {
      type: Number,
      required: true
    },
    okrxableId: {
      type: Number,
      required: true
    },
    okrxableType: {
      type: String,
      required: true
    },
    xFactors: {
      type: Array as PropType<Okrx[]>,
      required: true
    },
    readOnly: {
      type: Boolean
    },
    mode: {
      type: String as PropType<'okrx' | 'okrx-display-team' | 'okrx-display-user'>,
      default: 'okrx'
    },
  })
  
  </script>
  <style scoped lang="scss">
  .xfactors {
    position: relative;
  
    &::before {
      content: '';
      position: absolute;
      left: 15px;
      top: 0px;
      --tw-border-opacity: 1;
      background: rgb(216 219 226 / var(--tw-border-opacity));
      height: calc(100% - 30px);
      width: 1px;
    }
  
    &.readonly {
      &::before {
        height: calc(100% - 143px);
      }
    }
  }
  </style>
  