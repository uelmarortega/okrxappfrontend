<template>
  <div ref="chatItem">
    <div class="flex items-start chat-item relative">
      <div v-if="chat.causer == ChatCauser.AiSystem" class="relative w-[30px] h-[30px] rounded-full bg-white flex-none text-purple-600 dark:bg-black-600 dark:text-white dark:border dark:border-gray-600">
        <Fa class="absolute-center" :class="{ 'animate-pulse': chat.completion_status != CompletionStatus.Completed }" :icon="['fas', 'sparkles']" />
      </div>
      <div v-else-if="user" class="flex-none">
        <UserAvatar isShowOnlineIndicator :user="user" />
      </div>
      <div class="grow">
        <div class="items-center">
          <div class="bg-white px-3 py-1 rounded message ml-3 mr-4 mb-3 dark:bg-black-600/50 dark:text-white">
            <LoaderPlaceholder class="w-full my-3" v-if="!chat.message && chat.causer == ChatCauser.AiSystem" />
            <VueMarkdown class="message-content" v-else-if="chat.message" :source="chat.message" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, watch, ref, onMounted } from 'vue'
import VueMarkdown from 'vue-markdown-render'

// types
import type { Chat } from '@/types/Chat/Chat'

// stores
import { userStore } from '@/stores/user'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import CompletionStatus from '@/enum/modules/ai/CompletionStatus'
import LoaderPlaceholder from '@/components/atomic-design/atoms/LoaderPlaceholder.vue'
import ChatCauser from '@/enum/modules/chat/ChatCauser'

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

const emits = defineEmits(['imgLoaded', 'messageUpdated'])

// states
const chatItem = ref<HTMLElement>()

// computed
const user = computed(() => userStore().entries.find((i) => i.user_id === props.chat.user_id))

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
watch(() => props.chat.message, () => {
  console.log('message updated', props.chat)

  if (props.chat.completion_status == CompletionStatus.InProgress) {
    emits('messageUpdated')
    console.log('message updated')
  }
})
</script>
<style lang="scss" scoped>
.chat-item {
  & :deep(ul) {
    // return default ul and li styles
    list-style-type: disc;
    padding-left: 20px;

    li {
      margin-bottom: 0.5em;
    }
  }

  & :deep(.message-content) {
    * {
      margin: revert;
    }
  }

  .message {
    position: relative;
    border-bottom-left-radius: 0px;
  }

  .options {
    opacity: 0;
  }

  &:hover {
    .options {
      opacity: 1;
    }
  }

}
</style>
