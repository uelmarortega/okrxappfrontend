<template>
  <!-- @vue-ignore -->
  <router-link :to="notificationRedirectRoute" class="flex flex-row">
    <div class="w-[60px]">
      <img
        width="40"
        src="@/assets/images/notification/winwin/win_win_success.svg"
        class="dark:bg-white rounded-full"
      />
    </div>
    <div class="w-[310px]">
      <span class="text-[0.78rem] text-[#535A78] dark:text-white">
        <div>Your {{ winWinReportPeriod.review_type }} is in {{ weekCount }}.</div>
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

const winWinReportPeriod = computed(() => {
  return props.notification.data.win_win_report_period ?? props.notification.data.win_win_report
})

const weekCount = computed(() => {
  return winWinReportPeriod.value.days_reminder === 7 ? 'a week' : 'two weeks'
})
</script>
