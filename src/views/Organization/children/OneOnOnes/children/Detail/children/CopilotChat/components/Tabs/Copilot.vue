<template>
  <div class="flex flex-col justify-between h-full gap-3">
    <div class="overflow-y-auto max-h-[370px]">
      <div class="flex items-center justify-between bg-white dark:bg-black-800 dark:border-b-gray-600">
        <h2 class="text-xl font-bold text-primary">Main</h2>
        <div class="ml-auto dark:text-black-400">
          <button v-if="!showPlaceholder && !isNoMessage" class="p-3" @click="generateOtherOptions"
            v-tippy="'Generate Other Options'">
            <Fa :icon="['fa', 'arrows-retweet']" class="dark:hover:text-white" />
          </button>
          <button v-if="showPlaceholder && !isNoMessage" class="p-3" @click="showPlaceholder = false"
            v-tippy="'Prompt History'">
            <Fa :icon="['fal', 'list']" class="dark:hover:text-white" />
          </button>
        </div>
      </div>
      <!-- Chat Area -->
      <div v-if="copilotSession" class="relative">
        <div v-if="showPlaceholder">
          <div>
            <div class="flex flex-col items-center justify-center text-center">
              <div>
                <img src="@/assets/images/1on1/copilot/icon-bubble.svg" width="50">
              </div>
              <div class="my-3">
                <h4
                  class="text-2xl font-bold bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 bg-clip-text text-transparent">
                  Hello, <span class="capitalize">{{ userMember?.profile?.first_name }}</span>
                </h4>
                <h5 class="font-medium text-gray-500 text-lg typewriter-animation">
                  How can I help you today?
                </h5>
              </div>
              <div class="space-y-4 w-full">
                <button type="button"
                  @click="submit('Please generate a meeting overview based on the Pre-Meeting Insight for me.')"
                  class="cursor-pointer block w-full border border-gray-300 text-base text-center text-gray-700 py-2 rounded hover:bg-gray-100">
                  Meeting Overview
                </button>
                <button type="button" @click="submit('Please generate a conversation guide for me.')"
                  class="cursor-pointer block w-full border border-gray-300 text-base text-center text-gray-700 py-2 rounded hover:bg-gray-100">
                  Conversation Guidance
                </button>
                <button type="button" @click="submit('Please generate possible action items for me.')"
                  class="cursor-pointer block w-full border border-gray-300 text-base text-center text-gray-700 py-2 rounded hover:bg-gray-100">
                  Action Items Generator
                </button>
                <button type="button" @click="submit('Please generate OKRx scoreboard insights for me.')"
                  class="cursor-pointer block w-full border border-gray-300 text-base text-center text-gray-700 py-2 rounded hover:bg-gray-100">
                  OKRx Scoreboard Insights
                </button>
              </div>
            </div>
          </div>
        </div>
        <ChatFeed v-show="!showPlaceholder" ref="chatFeed" :chatable-id="copilotSession.copilot_session_id"
          @noMessages="isNoMessage = true" chatable-type="copilot_session" />
      </div>
      <!-- Loading State -->
      <div v-else>
        <div class="absolute-center">
          <Spinner color="purple" size="10" />
        </div>
      </div>
    </div>

    <!-- Chat Input -->
    <div>
      <ChatBox v-if="copilotSession" @created="handleCreated"
        :chatable-id="copilotSession.copilot_session_id" chatable-type="copilot_session" />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, nextTick, onMounted, ref, watch } from 'vue'

// enums
import Model from '@/enum/modules/Model';
import type { Chat } from '@/types/Chat/Chat';

// types
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser'

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user'
import { userStore } from '@/stores/user'
import { chatStore } from '@/stores/chat/chat'
import { copilotSessionStore } from '@/stores/ai/copilot_session';
import { authStore } from '@/stores/auth';

// relative components
import ChatFeed from '@/components/atomic-design/organisms/Copilot/components/ChatFeed/index.vue'
import ChatBox from '@/components/atomic-design/organisms/Copilot/components/ChatBox/index.vue'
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
const oneOnOneUsers = computed(() =>
  oneOnOneUserStore().entries.filter(
    (entry: OneOnOneUser) => entry.one_on_one_id === props.sessionableId
  )
)
const member = computed(() => oneOnOneUsers.value?.find((entry) => entry.role === 'member'))
const userMember = computed(() => userStore().entries.find((entry: any) => entry.user_id === member.value?.user_id))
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

function submit(message: string) {
  const chatForm = new Form({
    chatable_id: copilotSession.value?.copilot_session_id,
    chatable_type: 'copilot_session',
    message: message
  })

  if (!chatForm.busy) {
    chatStore()
      .post(chatForm)
      .then((data) => {
        setTimeout(() => {
          handleCreated(data as Chat)
        }, 200)
      })
  }
}

function generateOtherOptions() {
  showPlaceholder.value = true
  isNoMessage.value = false
}

onMounted(() => {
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
})

watch(() => copilotSession.value, () => {
  if (copilotSession.value) {
    chatStore().listen(copilotSession.value.copilot_session_id, Model.CopilotSession)
  }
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