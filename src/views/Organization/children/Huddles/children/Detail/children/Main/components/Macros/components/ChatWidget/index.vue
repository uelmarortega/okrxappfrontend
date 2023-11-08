<template>
  <div class="h-full flex flex-col bg-gray-200">
    <div class="flex border-b items-center bg-white">
      <div class="flex items-center p-3">
        <div class="text-lg pr-3">
          <Fa :icon="['fas', 'message-lines']" />
        </div>
        <div>
          Team Chat
        </div>
      </div>
      <div class="ml-auto">
        <button class="p-3">
          <Fa :icon="['fal', 'close']" />
        </button>
      </div>
    </div>
    <div class="grow relative">
      <ChatFeed :chatable-id="chatableId" :chatable-type="chatableType" />
    </div>
    <div class="p-3">
      <div class="bg-white p-3">
        <!-- chat box here -->
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// relative components
import ChatFeed from './components/ChatFeed/index.vue'

defineProps({
  chatableId: {
    type: Number,
    required: true
  },
  chatableType: {
    type: String,
    required: true
  },
})
</script>