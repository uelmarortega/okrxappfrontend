<template>
  <div v-if="isSelf" class="p-3 flex items-end chat-item relative is-self justify-end">
    <div class="bg-primary p-3 rounded message mr-3 mb-1 text-white">
      <div v-html="chat.message"></div>
    </div>
    <div v-if="user">
      <UserAvatar isShowOnlineIndicator :user="user" />
    </div>
  </div>
  <div v-else class="flex items-end chat-item relative">
    <div v-if="user">
      <UserAvatar isShowOnlineIndicator :user="user" />
    </div>
    <div class="bg-white p-3 rounded message ml-3 mb-1">
      <div v-html="chat.message"></div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue';

// types
import type { Chat } from '@/types/Chat/Chat'

// stores
import { authStore } from '@/stores/auth';
import { userStore } from '@/stores/user';

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';

const props = defineProps({
  chat: {
    type: Object as PropType<Chat>,
    required: true
  }
})

// computed
const isSelf = computed(() => props.chat.user_id === authStore().user?.user_id)
const user = computed(() => userStore().entries.find((i) => i.user_id === props.chat.user_id))
</script>
<style scoped lang="scss">
.chat-item {
  .message {
    position: relative;
    border-bottom-left-radius: 0px;

    &::before {
      content: "";
      position: absolute;
      right: 100%;
      bottom: 0;
      border-bottom: 10px solid #fff;
      border-left: 10px solid transparent;
    }
  }

  &.is-self {
    .message {
      border-bottom-left-radius: 10px;
      border-bottom-right-radius: 0px;

      &::before {
        content: "";
        position: absolute;
        border-left: none;
        left: 100%;
        bottom: 0;
        border-bottom: 10px solid #1560f6;
        border-right: 10px solid transparent;
      }
    }
  }
}
</style>