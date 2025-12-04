<template>
  <router-link :to="notificationRedirectRoute" class="flex flex-row">
    <div class="w-[60px]">
      <UserAvatar :user="updatedBy" :size="45" class="w-[45px] h-[45px] items-center" />
    </div>
    <div class="w-[310px]">
      <span class="text-[0.78rem] text-[#535A78] dark:text-white">
        <b
          >{{ notification.data.updatedBy.profile.first_name }}
          {{ notification.data.updatedBy.profile.last_name }}</b
        >
        updated the details for <b>{{ notification.data.huddle_name }}</b></span
      >
      <div class="text-xs text-gray-500 dark:text-black-400">{{ currentDate }}</div>
    </div>
  </router-link>
</template>
<script setup lang="ts">
//npm
import { computed, type PropType } from 'vue'

//type
import type { Notification } from '@/types/Notification/Notification'
// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

const props = defineProps({
  notification: {
    type: Object as PropType<Notification>,
    required: true
  },
  currentDate: {
    type: String,
    required: true
  }
})

const notificationRedirectRoute = computed(() => {
  const route = {
    name: 'huddle.main',
    params: { huddle_id: props.notification.data.huddle_id, uuid: props.notification.data.organization_uuid }
  }

  return route
})
const updatedBy = computed(() => {
  return props.notification.data.updatedBy
})
</script>
