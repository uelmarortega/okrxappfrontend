<template>
  <div class="flex">
    <UserAvatar :user="user" class="rounded-full" :size="32" />
    <div class="ml-3">
      <div class="text-sm font-medium text-gray-900 dark:text-white">
        {{ user.profile?.full_name }}
      </div>
      <div class="text-sm text-gray-500 dark:text-black-400">
        {{ user.email }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import type { User } from '@/types/User/User';
import type { PropType } from 'vue';

defineProps({
  user: {
    type: Object as PropType<User>,
    required: true,
  }
})

</script>