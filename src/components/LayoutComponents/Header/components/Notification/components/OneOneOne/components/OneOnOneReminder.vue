<template>
  <!-- @vue-ignore -->
  <router-link :to="notificationRedirectRoute" class="flex flex-row">
    <div class="w-[60px]">
      <img width="40" src="@/assets/images/notification/1on1/1on1_reminder.svg" class="dark:bg-white rounded-full" />
    </div>
    <div class="w-[310px]">
      <span class="text-[0.78rem] text-[#535A78] dark:text-white"> Your <b>{{ notification.data.one_on_one.name }}</b> will start in
        <b>{{ notification.data.one_on_one.remind_minutes }} mins</b>.</span>
      <span v-if="authOneOnOneUser?.role === OneOnOneUserRole.Member" class="dark:text-white">
        Fill out the <b>Check-in</b> form to prepare for the meeting.
      </span>
      <span v-if="authOneOnOneUser?.role === OneOnOneUserRole.Leader" class="dark:text-white">
        Review the <b>Check-in</b> form filled by the team member.
      </span>
      <div class="text-xs text-gray-500 dark:text-black-400">{{ currentDate }}</div>
    </div>
  </router-link>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// enums
import OneOnOneUserRole from '@/enum/modules/one_on_one/OneOnOneUserRole';

// types
import type { Notification } from '@/types/Notification/Notification'

// stores
import { oneOnOneUserStore } from '@/stores/one_on_one/one_on_one_user';
import { authStore } from '@/stores/auth';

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

// computed
const authOneOnOneUser = computed(() => oneOnOneUserStore().entries.find(i => i.one_on_one_id === props.notification.data.one_on_one_id && i.user_id === authStore().user_id))
const notificationRedirectRoute = computed(() => {
  let route: any = {}

  switch (authOneOnOneUser.value?.role) {
    case OneOnOneUserRole.Member:
      route = { name: 'one_on_one.ai_powered.check_in', params: { one_on_one_id: props.notification.data.one_on_one_id } }
      break
    case OneOnOneUserRole.Leader:
      route = { name: 'one_on_one.ai_powered.insights', params: { one_on_one_id: props.notification.data.one_on_one_id } }
      break
    default:
      route = { name: 'one_on_one.main', params: { one_on_one_id: props.notification.data.one_on_one_id } }
  }

  const organization = authStore().organizations.find((i: any) => i.organization_id == props.notification.data.one_on_one.organization_id)

  if (organization) {
    route.params.uuid = organization.uuid
  }

  return route
})

</script>