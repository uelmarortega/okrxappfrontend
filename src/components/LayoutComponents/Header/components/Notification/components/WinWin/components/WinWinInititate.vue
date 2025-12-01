<template>
    <!-- @vue-ignore -->
<router-link :to="notificationRedirectRoute" class="flex flex-row" >
  <div class="w-[60px]">
    <UserAvatar
            :user="facilitator"
            :size="45"
            class="w-[45px] h-[45px] items-center"
          />
  </div>
  <div class="w-[310px]">
      <span class="text-[0.78rem] text-[#535A78] dark:text-white">
        <div v-if="authStore().user_id === employee.user_id"> <b>{{ facilitator.profile.full_name }}</b> has created and initiated your  "{{ reviewType }}"</div>
        <div v-else> <b>{{  facilitator.profile && facilitator.profile.full_name }}</b> has created and initiated Win:Win Session for {{  employee.profile && employee.profile.full_name }}'s "{{ reviewType }}". </div>  
      </span>
      <div class="text-xs text-gray-500 dark:text-black-400">{{currentDate}}</div>
  </div>
</router-link>
</template>
<script setup lang="ts">
//npm
import { computed, type PropType } from 'vue';
//type
import type { Notification } from '@/types/Notification/Notification'
// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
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

const facilitator = computed(() => {
    return props.notification.data.facilitator
})

const employee = computed(() => {
    return props.notification.data.employee
})

const reviewType = computed(() => {
    return props.notification.data.review_type
})

</script>