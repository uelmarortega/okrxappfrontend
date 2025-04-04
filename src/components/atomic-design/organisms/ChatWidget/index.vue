<template>
  <div class="h-full flex flex-col bg-gray-100 dark:bg-black-700">
    <div class="grow relative">
      <ChatFeed ref="chatFeed" :chatable-id="chatableId" :chatable-type="chatableType" :unreadChatsCount="unreadChatsCount" />
    </div>
    <ChatBox ref="chatBox" @created="handleCreated" :chatable-id="chatableId" :chatable-type="chatableType" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref } from 'vue'

// stores
import { chatStore } from '@/stores/chat/chat'

// relative components
import ChatFeed from './components/ChatFeed/index.vue'
import ChatBox from './components/ChatBox/index.vue'
import { huddleStore } from '@/stores/huddle/huddle';
import Model from '@/enum/modules/Model';
import { okrxStore } from '@/stores/okrx/okrx';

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
const chatFeed = ref<InstanceType<typeof ChatFeed>>()
const chatBox = ref<InstanceType<typeof ChatBox>>()

// computed
const unreadChatsCount = computed(() => {
  switch(props.chatableType) {
    case Model.Huddle:
      return huddleStore().entries.find(i => i.huddle_id === props.chatableId)?.unread_chats_count || 0
    case Model.Okrx:
      return okrxStore().entries.find(i => i.okrx_id === props.chatableId)?.unread_chats_count || 0
  }
  return
})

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
