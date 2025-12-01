<template>
  <!-- @vue-ignore -->
  <router-link :to="notificationRedirectRoute" class="flex flex-row">
    <div class="w-[60px]">
      <UserAvatar :user="reviewer" :size="45" class="w-[45px] h-[45px] items-center" />
    </div>
    <div class="w-[310px]">
      <span class="text-[0.78rem] text-[#535A78] dark:text-white">
        <b>{{ reviewer.profile.full_name }}</b> completed the "360 Degree Feedback" form for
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
  return props.notification.data.win_win_report_id
    ? {
        name: 'tsd_feedback_form',
        params: {
          win_win_report_id: props.notification.data.win_win_report_id,
          tsd_feedback_form_id: props.notification.data.tsd_feedback_form_id,
          uuid: props.notification.data.organization_uuid
        }
      }
    : '/'
})

const teamMember = computed(() => {
  return props.notification.data.win_win_report_user
})
const reviewer = computed(() => {
  return props.notification.data.win_win_feedback_form_user
})
</script>
