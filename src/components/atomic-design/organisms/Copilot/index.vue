<template>
  <div v-if="copilotSession" class="h-full flex flex-col bg-gray-100">
    <div class="grow relative">
      <ChatFeed ref="chatFeed" :chatable-id="copilotSession.copilot_session_id" chatable-type="copilot_session" />
    </div>
    <ChatBox ref="chatBox" @created="handleCreated" :chatable-id="copilotSession.copilot_session_id" chatable-type="copilot_session" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, nextTick, onMounted, ref, watch } from 'vue'

// enums
import Model from '@/enum/modules/Model';

// stores
import { chatStore } from '@/stores/chat/chat'
import { copilotSessionStore } from '@/stores/ai/copilot_session';

// relative components
import ChatFeed from './components/ChatFeed/index.vue'
import ChatBox from './components/ChatBox/index.vue'
import useCopilot from '@/composables/utils/Chat/useCopilot';
import type { Chat } from '@/types/Chat/Chat';

const props = defineProps({
  sessionableId: {
    type: Number,
    required: true
  },
  sessionableType: {
    type: String,
    required: true
  },
})

// states
const chatFeed = ref<InstanceType<typeof ChatFeed>>()
const chatBox = ref<InstanceType<typeof ChatBox>>()
const form = ref(new Form({
  sessionable_id: null,
  sessionable_type: 'session',
}))

// computed
const copilotSession = computed(() => copilotSessionStore().entries.find(i => i.sessionable_id == props.sessionableId && i.sessionable_type == props.sessionableType))

// methods
function handleCreated(chat: Chat) {
  chatFeed.value?.toBottomMost()

  useCopilot().generateAIResponse(chat)
  .then(() => {
    nextTick(() => {
      chatFeed.value?.toBottomMost()
    })
  })
}
function focus() {
  chatBox.value?.focus()
}
function messageFeedToBottomMost() {
  chatFeed.value?.toBottomMost()
}
function initiateCopilotSession() {
  form.value.sessionable_id = props.sessionableId
  copilotSessionStore().post(form.value)
}

onMounted(() => {
  copilotSessionStore().get({
    params: {
      sessionable_id: props.sessionableId,
      sessionable_type: props.sessionableType,
      eager_loads: ['sessionable'],
    },
  })
  .then(() => {
    if (!copilotSession.value) {
      initiateCopilotSession()
    }
  })
})

watch(() => copilotSession.value, () => {
  if (copilotSession.value) {
    chatStore().listen(copilotSession.value.copilot_session_id, Model.CopilotSession)
  }
})

defineExpose({
  focus,
  messageFeedToBottomMost
})
</script>
