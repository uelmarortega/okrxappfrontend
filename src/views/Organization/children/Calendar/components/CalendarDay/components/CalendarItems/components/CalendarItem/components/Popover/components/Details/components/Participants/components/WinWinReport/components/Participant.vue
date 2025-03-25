<template>
  <div class="flex" v-if="user">
    <div class="mr-2">
      <UserAvatar :user="user" />
    </div>
    <div>
      <div class="dark:text-white">{{ user.profile?.full_name }}</div>
      <div class="text-gray-500 text-sm dark:text-black-400">
        {{ user.profile?.role  }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType } from 'vue';

// types
import type { User } from '@/types/User/User';

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';

defineProps({
  user: {
    type: Object as PropType<User>,
    required: true
  }
})
</script>