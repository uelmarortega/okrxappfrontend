<template>
  <div class="h-full flex flex-col bg-gray-100 dark:bg-black-700">
    <div class="flex border-b items-center bg-white dark:bg-black-700 dark:border-b-gray-600">
      <div class="flex items-center p-3 dark:text-white">
        <div class="text-lg pr-3">
          <Fa :icon="['fas', 'message-lines']" />
        </div>
        <div>Team Chat</div>
      </div>
      <div class="ml-auto">
        <button class="p-3 dark:text-black-400 dark:hover:text-white" @click="$emit('close')">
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