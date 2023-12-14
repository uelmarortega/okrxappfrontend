<template>
  <div class="flex">
    <UserAvatar :user="user" class="rounded-full" :size="32" />
    <div class="ml-3">
      <div class="text-sm font-medium text-gray-900">
        {{ user.profile.full_name }}
      </div>
      <div class="text-sm text-gray-500">
        {{ user.email }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

defineProps({
  user: {
    type: Object,
    required: true,
  }
})

</script>