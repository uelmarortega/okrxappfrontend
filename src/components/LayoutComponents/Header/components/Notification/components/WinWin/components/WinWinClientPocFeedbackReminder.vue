<template>
  <!-- @vue-ignore -->
  <router-link :to="notificationRedirectRoute" class="flex flex-row">
    <div class="w-[60px]">
      <UserAvatar v-if="employee" :user="employee" :size="45" class="w-[45px] h-[45px] items-center" />
      <img v-else width="40" src="@/assets/images/notification/winwin/win_win_primary.svg" class="dark:bg-white rounded-full" />
    </div>
    <div class="w-[310px]">
      <span class="text-[0.78rem] text-[#535A78] dark:text-white">
        You have been assigned to answer "360 Degree Feedback" form for <b>{{ employee.profile.first_name }}
          {{ employee.profile.last_name }}</b>'s WIN:WIN Report
      </span>
      <div class="text-xs text-gray-500 dark:text-black-400">{{ currentDate }}</div>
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
  return {
    name: 'client_poc_tsd_feedback_form.forms',
    params: {
      uuid: props.notification.data.win_win_client_poc_uuid
    }
  }
})
const employee = computed(() => {
  return props.notification.data.employee
})

</script>