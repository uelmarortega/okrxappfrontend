<template>
    <!-- @vue-ignore -->
<router-link :to="notificationRedirectRoute" class="flex flex-row" >
  <div class="w-[60px]">
    <UserAvatar v-if="employee.user_id != authStore().user_id"
            :user="employee"
            :size="45"
            class="w-[45px] h-[45px] items-center"
          />
    <img v-else width="40" height="40" src="/src/assets/images/notification/winwin/win-win-feedback.svg"/>
  </div>
  <div class="w-[310px]">
      <span class="text-[0.78rem] text-[#535A78]">
        <div v-if="employee.user_id != authStore().user_id">
          You have been assigned to answer "360 Degree Feedback"  form for <b>{{employee.profile.first_name}} {{employee.profile.last_name}}</b>'s WIN:WIN Report scheduled on <b>{{ format(parseISO(reviewDate), "dd LLLL yyyy") }}</b> at <b>{{ tConvert(reviewTime)}}</b>
        </div>
        <div v-else>
          Complete your <b>{{formTitle}}</b> for your WIN:WIN Review.
        </div>
      </span>
      <div class="text-xs text-gray-500">{{currentDate}}</div>
  </div>
</router-link>
</template>
<script setup lang="ts">
//npm
import { computed, type PropType } from 'vue';
import { format, parseISO} from 'date-fns';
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
  return props.notification.data.win_win_report_id ? { name: 'tsd_feedback_form', params: {win_win_report_id: props.notification.data.win_win_report_id,tsd_feedback_form_id:props.notification.data.tsd_feedback_form_id}} : '/'
})
const employee = computed(() => {
    return props.notification.data.employee
})

const reviewDate = computed(() => {
    return props.notification.data.review_date
})

const reviewTime = computed(() => {
    return props.notification.data.review_time
})

const formTitle = computed(() => {
    return props.notification.data.form_title
})

function tConvert (time:any) {
  if(time){
  // Check correct time format and split into components
  time = time.toString ().match (/^([01]\d|2[0-3])(:)([0-5]\d)(:[0-5]\d)?$/) || [time];

  if (time.length > 1) { // If time format correct
    time = time.slice (1);  // Remove full string match value
    time[5] = +time[0] < 12 ? 'AM' : 'PM'; // Set AM/PM
    time[0] = +time[0] % 12 || 12; // Adjust hours
    time[3] = ' '
  }

  return time.join (''); // return adjusted time or original string
  }else{
    return "8:00 AM"
  }
  
}

</script>