<template>
  <!-- @vue-ignore -->
  <router-link :to="notificationRedirectRoute" class="flex flex-row">
    <div class="w-[60px]">
      <UserAvatar :user="facilitator" :size="45" class="w-[45px] h-[45px] items-center" />
    </div>
    <div class="w-[310px]">
      <span class="text-[0.78rem] text-[#535A78] dark:text-white">
        You have been assigned as a reviewer/facilitator for <b>{{ employee.profile.full_name }}</b
        >'s "{{ reviewType }}" Win:Win Session.
      </span>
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
        name: 'win_win_report.huddle_statistics',
        params: { win_win_report_id: props.notification.data.win_win_report_id, uuid: props.notification.data.organization_uuid }
      }
    : {
        name: 'win_win_report.huddle_statistics',
        params: { win_win_report_id: props.notification.data.win_win_report.win_win_report_id, uuid: props.notification.data.organization_uuid }
      }
})

const employee = computed(() => {
  return props.notification.data.employee
})

const reviewType = computed(() => {
  return props.notification.data.review_type
})

const facilitator = computed(() => {
  return props.notification.data.facilitator
})
</script>
