<template>
    <!-- @vue-ignore -->
<router-link :to="notificationRedirectRoute" class="flex flex-row" >
  <div class="w-[60px]">
    <img width="40" src="@/assets/images/notification/winwin/win_win_success.svg" class="dark:bg-white rounded-full" />
  </div>
  <div class="w-[310px]">
      <span class="text-[0.78rem] text-[#535A78] dark:text-white"  v-if="authStore().user_id === winWinReportPeriod.user_id || !employee || !employee.profile ">Your <b>WIN:WIN Review Session</b> has been completed.</span>
      <span class="text-[0.78rem] text-[#535A78] dark:text-white"  v-else><b>{{ employee.profile.full_name }}'s WIN:WIN Review</b> has been completed.</span>  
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
  const route = { name: 'win_win_report.huddle_statistics', params: {win_win_report_id: props.notification.data.win_win_report.win_win_report_id, uuid: null}}

  const organization = authStore().organizations.find((i: any) => i.organization_id == props.notification.data.win_win_report.organization_id)

  if (organization) {
    route.params.uuid = organization.uuid
  }

  return route
})


const winWinReportPeriod = computed(() => {
    return props.notification.data.win_win_report_period ? props.notification.data.win_win_report_period : props.notification.data.win_win_report
})

const employee = computed(() => {
    return props.notification.data.employee
})


</script>