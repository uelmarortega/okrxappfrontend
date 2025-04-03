<template>
  <div class="h-full flex flex-col bg-gray-100 dark:bg-black-800">
    <div class="bg-white border-b flex dark:bg-black-800 dark:border-b-gray-600">
      <div class="p-3">
        <Fa :icon="['fas', 'sparkles']" class="mr-3 dark:text-white" />
        <b class="dark:text-white">Copilot</b>
      </div>
      <div class="ml-auto dark:text-black-400">
        <button v-if="!showPlaceholder && !isNoMessage" class="p-3" @click="generateOtherOptions"
          v-tippy="'Generate Other Options'">
          <Fa :icon="['fa', 'arrows-retweet']" class="dark:hover:text-white" />
        </button>
        <button v-if="showPlaceholder && !isNoMessage" class="p-3" @click="showPlaceholder = false"
          v-tippy="'Prompt History'">
          <Fa :icon="['fal', 'list']" class="dark:hover:text-white"/>
        </button>
        <button class="p-3" @click="copilotSessionStore().toggleCopilotWidget">
          <Fa :icon="['fal', 'close']" class="dark:hover:text-white" />
        </button>
      </div>
    </div>
    <div v-if="copilotSession" class="grow relative">
      <Placeholder v-if="showPlaceholder" @created="handleCreated" :chatable-id="copilotSession.copilot_session_id"
        chatable-type="copilot_session" />
      <ChatFeed v-show="!showPlaceholder" ref="chatFeed" :chatable-id="copilotSession.copilot_session_id"
        @noMessages="isNoMessage = true" chatable-type="copilot_session" />
    </div>
    <div class="grow relative" v-else>
      <div class="absolute-center">
        <Spinner color="purple" size="10" />
      </div>
    </div>

    <ChatBox v-if="copilotSession" ref="chatBox" @created="handleCreated"
      :chatable-id="copilotSession.copilot_session_id" chatable-type="copilot_session" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, nextTick, onMounted, ref, watch } from 'vue'

// enums
import Model from '@/enum/modules/Model';
import type { Chat } from '@/types/Chat/Chat';

// stores
import { chatStore } from '@/stores/chat/chat'
import { copilotSessionStore } from '@/stores/ai/copilot_session';

// relative components
import ChatFeed from './components/ChatFeed/index.vue'
import ChatBox from './components/ChatBox/index.vue'
import useCopilot from '@/composables/utils/Chat/useCopilot';
import Placeholder from './components/Placeholder.vue';
import { authStore } from '@/stores/auth';
import { Spinner } from 'flowbite-vue';

const props = defineProps({
  sessionableId: {
    type: Number,
    required: true
  },
  sessionableType: {
    type: String,
    default: 'session'
  },
})

// states
const chatFeed = ref<InstanceType<typeof ChatFeed>>()
const chatBox = ref<InstanceType<typeof ChatBox>>()
const form = ref(new Form({
  sessionable_id: null,
  sessionable_type: 'session',
}))
const isNoMessage = ref(false)
const showPlaceholder = ref(true)

// computed
const copilotSession = computed(() => copilotSessionStore().entries.find(i => i.sessionable_id == props.sessionableId && i.sessionable_type == props.sessionableType && i.created_by == authStore().user_id))

// methods
function handleCreated(chat: Chat) {
  isNoMessage.value = false
  showPlaceholder.value = false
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
function generateOtherOptions() {
  showPlaceholder.value = true
  isNoMessage.value = false
}


onMounted(() => {
  copilotSessionStore().get({
    params: {
      sessionable_id: props.sessionableId,
      sessionable_type: props.sessionableType,
      eager_loads: ['sessionable'],
      created_by: authStore().user_id,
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
