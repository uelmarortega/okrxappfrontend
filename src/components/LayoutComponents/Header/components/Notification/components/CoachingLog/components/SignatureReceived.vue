<template>
  <router-link :to="notificationRedirectRoute" class="flex flex-row" >
    <div class="w-[60px]">
      <img width="40" src="@/assets/images/notification/coaching_log/coaching_log_check.svg" class="dark:bg-white rounded-full" />
    </div>
    <div class="w-[310px]">
        <span class="text-[0.78rem] text-[#535A78] dark:text-white">
          You have signed your coaching log for your 1:1 session with <b>{{ userName }}</b> on <b>{{ sessionDateFormatted }}</b>
        </span>
        <div class="text-xs text-gray-500 dark:text-black-400">{{ currentDate }}</div>
    </div>
  </router-link>
</template>

<script setup lang="ts">
//npm
import { computed, type PropType } from 'vue';
import { format, parseISO } from 'date-fns'

//type
import type { Notification } from '@/types/Notification/Notification'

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

const userName = computed(() => {
  return props.notification.data.user_role === 'leader' ? props.notification.data.member_name : props.notification.data.leader_name
})

const sessionDateFormatted = computed(() => {
  return format(parseISO(props.notification.data.coaching_log_session.session_date), 'MMM d, yyyy')
})

const notificationRedirectRoute = computed(() => {
  return { 
    name: 'one_on_one.coaching', 
    params: { one_on_one_id: props.notification.data.coaching_log_session.sessionable_id },
    query: { session_date: props.notification.data.coaching_log_session.session_date },
  }
})
</script>