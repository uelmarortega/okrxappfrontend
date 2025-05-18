<template>
  <div class="rounded border p-2">
    <div class="flex">
      <div class="mr-2">
        <UserAvatar :user="user" />
      </div>
      <div class="max-w-[200px]">
        <div class="text-ellipsis whitespace-nowrap overflow-hidden dark:text-white">
          {{ user.profile?.full_name }}
        </div>
        <div class="text-sm text-gray-500 text-ellipsis whitespace-nowrap overflow-hidden dark:text-black-400">
          {{ user.profile?.role }}
        </div>
      </div>
      <div class="ml-2">
        <button @click="$emit('remove', user)" class="btn btn-sm btn-light hover:text-danger" v-tippy="'Remove'">
          <Fa :icon="['fal', 'close']" />
        </button>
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