<template>
  <router-link :to="notificationRedirectRoute" class="flex flex-row">
    <div class="w-[60px]">
      <img
        width="40"
        src="@/assets/images/notification/huddle/huddle_new_member.svg"
        class="dark:bg-white rounded-full"
      />
    </div>
    <div class="w-[310px]">
      <span class="text-[0.78rem] text-[#535A78] dark:text-white">
        A new team member
        <b
          >{{ notification.data?.member.user.profile.first_name }}
          {{ notification.data?.member.user.profile.last_name }}</b
        >
        was added to your <b>{{ notification.data?.huddle_name }}</b
        >.</span
      >
      <div class="text-xs text-gray-500 dark:text-black-400">{{ currentDate }}</div>
    </div>
  </router-link>
</template>
<script setup lang="ts">
//npm
import { computed, type PropType } from 'vue'

// store
import { authStore } from '@/stores/auth'

//type
import type { Notification } from '@/types/Notification/Notification'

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
    (i: any) => i.organization_id == props.notification.data.member.organization_id
  )

  if (organization) {
    route.params.uuid = organization.uuid
  }

  return route
})
</script>
