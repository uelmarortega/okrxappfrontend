<template>
  <!-- @vue-ignore -->
  <router-link :to="notificationRedirectRoute" class="flex flex-row">
    <div class="w-[60px]">
      <img width="40" src="@/assets/images/notification/winwin/win_win_success.svg" class="dark:bg-white rounded-full" />
    </div>
    <div class="w-[310px]">
      <span class="text-[0.78rem] text-[#535A78] dark:text-white">
        Client <b>{{ `${notification.data.client_poc_first_name} ${notification.data.client_poc_last_name}` }}</b> completed the "360 Degree Feedback" form for
        <b>{{ teamMember.profile.full_name }} </b>'s WIN:WIN Report. *View Form*</span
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
    name: 'win_win_report.tsd_feedback.client_feedback',
    params: { win_win_report_id: props.notification.data.win_win_report.win_win_report_id, uuid: null }
  }

  const organization = authStore().organizations.find((i: any) => i.organization_id == props.notification.data.win_win_report.organization_id)

  if (organization) {
    route.params.uuid = organization.uuid
  }

  return route
})

const teamMember = computed(() => {
  return props.notification.data.win_win_report_user
})
</script>
