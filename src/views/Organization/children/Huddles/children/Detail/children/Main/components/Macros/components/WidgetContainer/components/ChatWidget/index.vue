<template>
  <div class="h-full flex flex-col bg-gray-100">
    <div class="flex border-b items-center bg-white">
      <div class="flex items-center p-3">
        <div class="text-lg pr-3">
          <Fa :icon="['fas', 'message-lines']" />
        </div>
        <div>Team Chat</div>
      </div>
      <div class="ml-auto">
        <button class="p-3" @click="$emit('close')">
          <Fa :icon="['fal', 'close']" />
        </button>
      </div>
    </div>
    <div class="grow">
      <ChatWidget ref="chatWidget" :chatable-id="chatableId" :chatable-type="chatableType" />
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref } from 'vue';

// common components
import ChatWidget from '@/components/atomic-design/organisms/ChatWidget/index.vue'

defineProps({
  chatableId: {
    type: Number,
    required: true
  },
  chatableType: {
    type: String,
    required: true
  }
})

const chatWidget = ref<InstanceType<typeof ChatWidget>>()

defineExpose({
  focus: () => {
    chatWidget.value?.focus()
  },
  messageFeedToBottomMost: () => {
    chatWidget.value?.messageFeedToBottomMost()
  }
})
</script>