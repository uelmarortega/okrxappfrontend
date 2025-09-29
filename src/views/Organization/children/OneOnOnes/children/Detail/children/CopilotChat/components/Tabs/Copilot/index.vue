<template>
  <div class="flex flex-col justify-between h-full gap-3">
    <div class="min-h-[370px] relative">
      <div class="flex items-center justify-between dark:border-b-gray-600">
        <h2 class="text-xl font-bold text-primary">Main</h2>
        <div class="ml-auto flex items-center dark:text-black-400 space-x-2">
          <button type="button" v-if="showPlaceholder && !isNoMessage" @click="showPlaceholder = false"
            v-tippy="'Prompt History'">
            <Fa :icon="['fal', 'list']" class="w-5 h-5 dark:hover:text-white" />
          </button>
          <button type="button" v-if="!showPlaceholder && !isNoMessage" @click="chatFeed?.toBottomMost()">
            <Fa :icon="['fal', 'arrow-down']" class="w-4 h-4 dark:hover:text-white" />
          </button>
          <button type="button" v-if="!showPlaceholder && !isNoMessage" @click="generateOtherOptions"
            v-tippy="'Generate Other Options'">
            <Fa :icon="['fa', 'arrows-retweet']" class="w-5 h-5 dark:hover:text-white" />
          </button>
        </div>
      </div>
      <div v-if="copilotSession">
        <Placeholder v-if="showPlaceholder" :chatable-id="copilotSession.copilot_session_id" @created="handleCreated" />
        <ChatFeed v-show="!showPlaceholder" ref="chatFeed" :chatable-id="copilotSession.copilot_session_id"
          @noMessages="isNoMessage = true" chatable-type="copilot_session" />
      </div>
      <div v-else>
        <div class="absolute-center">
          <Spinner color="purple" size="10" />
        </div>
      </div>
    </div>

    <div>
      <ChatBox v-if="copilotSession" @created="handleCreated" :chatable-id="copilotSession.copilot_session_id"
        chatable-type="copilot_session" />
    </div>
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
import { authStore } from '@/stores/auth';

// relative components
import ChatFeed from './components/ChatFeed/index.vue'
import ChatBox from '@/components/atomic-design/organisms/Copilot/components/ChatBox/index.vue'
import Placeholder from './components/Placeholder.vue'
import useCopilot from '@/composables/utils/Chat/useCopilot'
import { Spinner } from 'flowbite-vue';
import Form from '@/lib/Form';

const props = defineProps({
  sessionableId: {
    type: Number,
    required: true
  },
})

// states
const chatFeed = ref<InstanceType<typeof ChatFeed>>()
const form = ref(new Form({
  sessionable_id: null,
  sessionable_type: 'session',
}))
const isNoMessage = ref(false)
const showPlaceholder = ref(true)

// computed
const copilotSession = computed(() =>
  copilotSessionStore().entries.find(i =>
    i.sessionable_id == props.sessionableId &&
    i.sessionable_type == 'session' &&
    i.created_by == authStore().user_id
  )
)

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

function initiateCopilotSession() {
  form.value.sessionable_id = props.sessionableId
  copilotSessionStore().post(form.value)
}

function generateOtherOptions() {
  showPlaceholder.value = true
  isNoMessage.value = false
}

function fetchCopilotSession() {
  copilotSessionStore().get({
    params: {
      sessionable_id: props.sessionableId,
      sessionable_type: 'session',
      eager_loads: ['sessionable'],
      created_by: authStore().user_id,
    },
  })
    .then(() => {
      if (!copilotSession.value) {
        initiateCopilotSession()
      }
    })
}

watch(
  () => props.sessionableId,
  () => {
    fetchCopilotSession()
  }
)

watch(
  () => copilotSession.value,
  () => {
    if (copilotSession.value) {
      chatStore().listen(copilotSession.value.copilot_session_id, Model.CopilotSession)
    }
  }
)

onMounted(() => {
  fetchCopilotSession()
})
</script>

<style lang="scss" scoped>
@keyframes typewriter {
  0% {
    width: 0;
  }

  100% {
    width: 100%;
  }
}

.typewriter-animation {
  white-space: nowrap;
  overflow: hidden;
  display: inline-block;
  border-right: white;
  animation: typewriter 2s steps(40) 1 normal both,
    blink 0.75s step-end infinite;
}

@keyframes blink {

  0%,
  100% {
    border-color: transparent;
  }

  50% {
    border-color: black;
  }
}
</style>