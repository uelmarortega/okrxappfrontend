<template>
  <div class="rounded border inline-block shadow-sm hover:shadow hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-black-600">
    <div class="flex relative p-2 pr-6">
      <UserAvatar :user="user" class="mr-2" />
      <div>
        <div class="dark:text-white">
          {{ user.profile?.full_name }}
        </div>
        <div class="text-sm text-gray-800 dark:text-black-400">
          {{ user.profile?.role }}
        </div>

        <div
          @click="$emit('remove', user)"
          class="absolute top-[3px] right-[5px] text-danger cursor-pointer"
          v-tippy="'Remove'"
        >
          <Fa :icon="['fal', 'close']" />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { type PropType } from 'vue'

// types
import { type User } from '@/types/User/User'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
defineProps({
  user: {
    type: Object as PropType<User>,
    required: true
  }
})
</script>
