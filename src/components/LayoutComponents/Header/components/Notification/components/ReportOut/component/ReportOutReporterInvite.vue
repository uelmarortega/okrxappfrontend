<template>
  <!-- @vue-ignore -->
  <router-link :to="notificationRedirectRoute" class="flex flex-row">
    <div class="w-[60px]">
      <img
        width="40"
        src="@/assets/images/notification/report_out/report_out.svg"
        class="dark:bg-white rounded-full"
      />
    </div>
    <div class="w-[310px]">
      <span class="text-[0.78rem] text-[#535A78] dark:text-white">
        <b>{{ fullName }}</b> has invited you as a reporter to a Report Out session. <br />
        <b>{{ reportOutName }}</b>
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
  if (props.notification.data.data.report_out_id) {
    return {
      name: 'report_out',
      params: {
        report_out_id: props.notification.data.data.report_out_id,
        uuid: props.notification.data.data.organization_identifier
      }
    }
  }

  return '/'
})

const notifier = computed(() => {
  return props.notification.data.notifier
})

const reportOutName = computed(() => {
  return props.notification.data.data.report_out_name
})

const fullName = computed(() => {
  if (notifier.value.profile && notifier.value.profile.full_name) {
    return notifier.value.profile.full_name
  } else {
    return ''
  }
})
</script>
