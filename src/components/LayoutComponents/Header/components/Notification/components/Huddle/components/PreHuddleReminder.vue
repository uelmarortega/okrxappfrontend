<template>
  <router-link v-if="notificationRedirectRoute" :to="notificationRedirectRoute" class="flex flex-row">
    <div class="w-[60px]">
      <img
        width="40"
        src="@/assets/images/notification/huddle/huddle_reminder.svg"
        class="dark:bg-white rounded-full"
      />
    </div>
    <div class="w-[310px]">
      <span class="text-[0.78rem] text-[#535A78] dark:text-white">
        Your huddle group <b>{{ notification.data.huddle.name }}</b> will start in
        <b>{{ notification.data.huddle.remind_minutes }} minutes</b>.</span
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
import { authStore } from '@/stores/auth'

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
    params: { huddle_id: props.notification.data.huddle_id, uuid: null }
  }

  const organization = authStore().organizations.find(
    (i: any) => i.organization_id == props.notification.data.huddle.organization_id
  )

  if (organization) {
    route.params.uuid = organization.uuid
  } else {
    return null
  }
  
  return route
})
</script>
