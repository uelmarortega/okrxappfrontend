<template>
      <div class="flex flex-col w-full h-[84vh] bg-white rounded">
        <div class="border-b p-3">
          <OkrxPreview :okrx="okrx"/>
        </div>
        <div class="grow">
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
  const modal = ref<InstanceType <typeof Modal>>()
  const chatWidget = ref<InstanceType <typeof ChatWidget>>()
  
  // functions
  function show() {
    if (modal.value) {
      modal.value.show()
      setTimeout(() => {
        chatWidget.value?.focus()
      }, 500)
    }
  }
  function hide() {
    if (modal.value) {
      modal.value.hide()
    }
  }
  
  defineExpose({
    show,
    hide
  })
  
  </script>