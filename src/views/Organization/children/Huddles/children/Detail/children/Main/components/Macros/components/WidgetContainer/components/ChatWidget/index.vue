<template>
  <div class="h-full flex flex-col bg-gray-100">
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
        <button class="p-3" @click="$emit('close')">
          <Fa :icon="['fal', 'close']" />
        </button>
      </div>
    </div>
    <div class="grow relative">
      <ChatFeed ref="chatFeed" :chatable-id="chatableId" :chatable-type="chatableType" />
    </div>
    <ChatBox @created="handleCreated" :chatable-id="chatableId" :chatable-type="chatableType" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref } from 'vue';

// relative components
import ChatFeed from './components/ChatFeed/index.vue'
import ChatBox from './components/ChatBox/index.vue'
import { chatStore } from '@/stores/chat/chat';

const props = defineProps({
  chatableId: {
    type: Number,
    required: true
  },
  chatableType: {
    type: String,
    required: true
  },
})

// states
const chatFeed = ref<InstanceType <typeof ChatFeed>>()

// functions
function handleCreated() {
  chatFeed.value?.toBottomMost()
}

onMounted(() => {
  chatStore().listen(props.chatableId, props.chatableType)
})
</script>