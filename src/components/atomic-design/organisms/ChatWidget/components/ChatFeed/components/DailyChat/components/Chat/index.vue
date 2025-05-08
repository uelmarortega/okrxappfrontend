<template>
  <div ref="chatItem">
    <div v-if="isSelf" class="p-3 flex items-center chat-item relative is-self justify-end">
      <div class="items-end justify-end flex">
        <div>
          <div class="mr-3" v-if="hasReplayChat">
            <div class="text-sm mb-2 text-right" v-if="replyingToUser">
              <Fa :icon="['fal', 'reply']" class="inline-block mr-1" />
              {{ replyingToUser.profile?.full_name }}
            </div>
            <div class="flex justify-end">
              <div class="relative">
                <div v-html="replyChat?.message" class="text-base bg-gray-200 rounded message p-2 break-words dark:text-black-400 dark:bg-black-600"
                  :class="route.name == 'huddle.main.okrxs' ? 'customMaxWidth' : 'max-w-xs'">
                </div>
                <div class="absolute rounded-b w-full h-5 left-0 top-full bg-gray-200 dark:bg-black-600"></div>
              </div>
            </div>
          </div>
          <div class="flex items-center ">
            <div class="p-3 options relative flex items-center on-top-options">
              <Emojis :chat="chat" :isLeftAlign="true" :isFirstChat="isFirstChat" />
              <OptionsAlternate :chat="chat" />
            </div>
            <div class="relative">
              <div v-html="chat.message"
                class="text-base bg-primary text-white p-3 rounded message mr-3 mb-1 break-words"
                :class="route.name == 'huddle.main.okrxs' ? 'customMaxWidth' : 'max-w-xs'"></div>
              <div class="absolute -left-3 -bottom-2">
                <EmojiReactions :chat="chat" />
              </div>
            </div>
          </div>
        </div>
        <div v-if="user" class="flex-none">
          <UserAvatar isShowOnlineIndicator :user="user" />
        </div>
      </div>
    </div>
    <div v-else class="p-3 flex items-end chat-item relative">
      <div v-if="user" class="flex-none">
        <UserAvatar isShowOnlineIndicator :user="user" />
      </div>
      <div>
        <div class="ml-3" v-if="hasReplayChat">
          <div class="text-sm mb-2" v-if="replyingToUser">
            <Fa :icon="['fal', 'reply']" class="inline-block mr-1" />
            {{ replyingToUser.profile?.full_name }}
          </div>
          <div class="flex">
            <div class="relative">
              <div v-html="replyChat?.message" class="text-base bg-gray-200 rounded-t p-2 relative break-words dark:text-black-400 dark:bg-black-600"
                :class="route.name == 'huddle.main.okrxs' ? 'customMaxWidth' : 'max-w-xs'"></div>
              <div class="absolute rounded-b w-full h-5 left-0 top-full bg-gray-200 dark:bg-black-600"></div>
            </div>
          </div>
        </div>
        <div class="flex items-center">
          <div class="bg-white p-3 rounded message ml-3 mb-1 dark:bg-black-600 dark:text-white">
            <div v-html="chat.message" class="text-base break-words"
              :class="route.name == 'huddle.main.okrxs' ? 'customMaxWidth' : 'max-w-xs'"></div>
            <div class="absolute -right-3">
              <EmojiReactions :chat="chat" />
            </div>
          </div>
          <div class="p-3 options relative ">
            <Emojis :chat="chat" class="on-top-options" :isLeftAlign="false" :isFirstChat="isFirstChat" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, watch, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

// types
import type { Chat } from '@/types/Chat/Chat'

// stores
import { authStore } from '@/stores/auth'
import { userStore } from '@/stores/user'
import { chatStore } from '@/stores/chat/chat'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

// relative components
import Emojis from './components/Emojis/index.vue'
import EmojiReactions from './components/EmojiReactions/index.vue'
import OptionsAlternate from './components/Options/index.vue'

const props = defineProps({
  chat: {
    type: Object as PropType<Chat>,
    required: true
  },
  firstChatId: {
    type: Number,
    required: true
  },
})

const emits = defineEmits(['imgLoaded'])
const route = useRoute()

// states
const chatItem = ref<HTMLElement>()

// computed
const isSelf = computed(() => props.chat.user_id === authStore().user?.user_id)
const user = computed(() => userStore().entries.find((i) => i.user_id === props.chat.user_id))
const hasReplayChat = computed(() => props.chat.reply_chat_id !== null)
const replyChat = computed(() =>
  chatStore().entries.find((i) => i.chat_id === props.chat.reply_chat_id)
)
const replyingToUser = computed(() =>
  userStore().entries.find((i) => i.user_id === replyChat.value?.user_id)
)

const isFirstChat = computed(() => props.chat.chat_id === props.firstChatId)

// functions
function listenToImageLoaded() {
  const images = chatItem.value?.querySelectorAll('.message img') || []

  images.forEach((img) => {
    img.addEventListener('load', () => {
      emits('imgLoaded')
    })
  })
}

onMounted(() => {
  listenToImageLoaded()
})

watch(() => props.chat, () => {
  listenToImageLoaded()
})
</script>
<style lang="scss" scoped>
.chat-item {
  .message {
    position: relative;
    border-bottom-left-radius: 0px;

    &::before {
      content: '';
      position: absolute;
      right: 100%;
      bottom: 0;
      border-bottom: 10px solid #fff;
      border-left: 10px solid transparent;
    }
    
    .dark &::before {
      border-bottom: 10px solid #4b5563;
    }
  }

  &.is-self {
    .message {
      border-bottom-left-radius: 10px;
      border-bottom-right-radius: 0px;

      &::before {
        content: '';
        position: absolute;
        border-left: none;
        left: 100%;
        bottom: 0;
        border-bottom: 10px solid #4D11F6;
        border-right: 10px solid transparent;
      }
    }
  }

  .options {
    opacity: 0;
  }

  &:hover {
    .options {
      opacity: 1;
    }
  }

  .customMaxWidth {
    max-width: 13rem;
  }
}

.message-break {
  word-break: break-all;
}

.on-top-options {
  z-index: 999;
}
</style>
