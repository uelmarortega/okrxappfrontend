<template>
  <PerfectScrollbar class="!absolute h-full w-full">
    <div class="p-3">
      <Chat :chat="chat" v-for="chat in chats" :key="chat.chat_id" />
    </div>
  </PerfectScrollbar>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref } from 'vue';

// stores
import { chatStore } from '@/stores/chat/chat';

// relative components
import Chat from './components/Chat/index.vue'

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

// state
const meta = ref()

// computed
const chats = computed(() => chatStore().entries.filter(i => i.chatable_id === props.chatableId && i.chatable_type === props.chatableType).sort((a, b) => b.chat_id - a.chat_id))
const currentEarliestChat = computed(() => {
  if (chats.value.length === 0) return
  return chats.value[0]
})

// functions
function fetch() {
  const params: any = {
    chatable_id: props.chatableId,
    chatable_type: props.chatableType,
    eager_loads: ['user.profile', 'replyChat.user.profile']
  }

  if (currentEarliestChat.value) {
    params.earlier_than = currentEarliestChat.value.chat_id
  }

  chatStore().get({
    params,
  })
  .then((data: any) => {
    meta.value = data.meta
  })
}

onMounted(() => {
  fetch()
})
</script>