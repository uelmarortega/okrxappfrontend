<template>
    <div>
      <div v-if="chat">
          <div class="pl-1 flex relative">
              <div v-if="user" class="flex-none">
                  <UserAvatar isShowOnlineIndicator :user="user" />
              </div>
              <div class="pl-2">
                  <div class="text-black">
                      <span>{{ user!.profile?.full_name }}</span>
                  </div>
                <div v-html="chat.message" class="text-indigo-500"></div>
                <div class="text-xs text-gray-500">{{formatedDate}}</div>
              </div>
          <div>
        </div>
      </div>
      </div>
      <div v-else>
          <span class="text-gray-500 px-2">No Comments</span>
      </div>
    </div>

</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue'
import { formatDistance, parseISO } from 'date-fns'
//type
import type { Chat } from '@/types/Chat/Chat'
// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
// stores
import { userStore } from '@/stores/user'

const props = defineProps({
    chat: {
        type: Object as PropType<Chat>,
        default: null
    }
})

const user = computed(() => {
  return userStore().entries.find((user: any) => user.user_id === props.chat.user_id)
})

const formatedDate = computed(() => {
    return formatDistance(parseISO(props.chat.created_at), new Date())
})
</script>