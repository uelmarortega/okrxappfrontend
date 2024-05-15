<template>
  <div class="h-full flex flex-col bg-gray-100">
    <div class="grow relative">
      <ChatFeed ref="chatFeed" :chatable-id="chatableId" :chatable-type="chatableType" :unreadChatsCount="unreadChatsCount" />
    </div>
    <ChatBox ref="chatBox" @created="handleCreated" :chatable-id="chatableId" :chatable-type="chatableType" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref } from 'vue'

// stores
import { chatStore } from '@/stores/chat/chat'

// relative components
import ChatFeed from './components/ChatFeed/index.vue'
import ChatBox from './components/ChatBox/index.vue'

const props = defineProps({
  chatableId: {
    type: Number,
    required: true
  },
  chatableType: {
    type: String,
    required: true
  },
  unreadChatsCount: {
    type: Number,
    default: 0
  },
})

// states
const chatFeed = ref<InstanceType<typeof ChatFeed>>()
const chatBox = ref<InstanceType<typeof ChatBox>>()

// methods
function handleCreated() {
  chatFeed.value?.toBottomMost()
}
function focus() {
  chatBox.value?.focus()
}
function messageFeedToBottomMost() {
  chatFeed.value?.toBottomMost()
}

onMounted(() => {
  chatStore().listen(props.chatableId, props.chatableType)
})

defineExpose({
  focus,
  messageFeedToBottomMost
})
</script>
