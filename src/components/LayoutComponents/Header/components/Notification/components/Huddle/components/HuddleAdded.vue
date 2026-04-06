<template>
  <router-link v-if="notificationRedirectRoute" :to="notificationRedirectRoute" class="flex flex-row">
    <div class="w-[60px]">
      <UserAvatar :user="notifier" :size="45" class="w-[45px] h-[45px] items-center" />
    </div>
    <div class="w-[310px]">
      <span class="text-[0.78rem] text-[#535A78] dark:text-white"
        ><b
          >{{ notification.data.notifier.profile.first_name }}
          {{ notification.data.notifier.profile.last_name }}</b
        >
        added you to <b>{{ notification.data.huddle_name }}</b
        >.</span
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

const notifier = computed(() => {
  return props.notification.data.notifier
})
</script>
