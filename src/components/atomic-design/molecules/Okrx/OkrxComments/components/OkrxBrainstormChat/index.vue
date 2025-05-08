<template>
      <div class="flex flex-col w-full h-[84vh] bg-white dark:bg-black-700 rounded">
        <div class="border-b dark:border-b-gray-600 p-3">
          <OkrxPreview :okrx="okrx"/>
        </div>
        <div class="grow p">
          <ChatWidget ref="chatWidget" :chatable-id="okrx.okrx_id" chatable-type="okrx" />
        </div>
      </div>
  </template>
  <script setup lang="ts">
  // npm dependencies
  import { ref, type PropType } from 'vue';
  
  // custom types
  import type { Okrx } from '@/types/Okrx/Okrx';
  
  // common components
  import ChatWidget from '@/components/atomic-design/organisms/ChatWidget/index.vue'
  
  // relative components
  import OkrxPreview from './components/Okrx/index.vue'
  
  defineProps({
    okrx: {
      type: Object as PropType<Okrx>,
      required: true
    }
  })
  
  // state
  const chatWidget = ref<InstanceType <typeof ChatWidget>>()
  </script>