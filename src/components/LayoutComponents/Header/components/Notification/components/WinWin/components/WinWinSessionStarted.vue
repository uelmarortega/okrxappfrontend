<template>
    <!-- @vue-ignore -->
<router-link :to="notificationRedirectRoute" class="flex flex-row" >
  <div class="w-[60px]">
    <img width="40" src="@/assets/images/notification/winwin/win_win_primary.svg" class="dark:bg-white rounded-full" />
  </div>
  <div class="w-[310px]">
      <span class="text-[0.78rem] text-[#535A78] dark:text-white" v-if="authStore().user_id === employee.user_id || !employee">Your <b>WIN:WIN Review Session</b> has started.</span>
      <span class="text-[0.78rem] text-[#535A78] dark:text-white" v-else><b>{{ employee.profile.full_name }}'s WIN:WIN Review</b> Session has started.</span>
      <div class="text-xs text-gray-500 dark:text-black-400">{{currentDate}}</div>
  </div>
</router-link>
</template>
<script setup lang="ts">
//npm
import { computed, type PropType } from 'vue';
//type
import type { Notification } from '@/types/Notification/Notification'
//store
import { authStore } from '@/stores/auth'

const props = defineProps({
  notification:{
    type: Object as PropType<Notification>,
    required:true
  },
  currentDate:{
    type:String,
    required:true
  }
})

const notificationRedirectRoute = computed(() => {
  return props.notification.data.win_win_report_id? { name: 'win_win_report.huddle_statistics', params: {win_win_report_id: props.notification.data.win_win_report_id, uuid: props.notification.data.organization_uuid}} : 
  { name: 'win_win_report.huddle_statistics', params: {win_win_report_id: props.notification.data.win_win_report.win_win_report_id, uuid: props.notification.data.organization_uuid}} 
})

const employee = computed(() => {
    return props.notification.data.employee
})

</script>