<template>
  <router-link :to="notificationRedirectRoute" class="flex flex-row" >
      <div class="w-[60px] flex items-center justify-center" >
        <Fa :icon="['fas', 'cake-candles']" class="text-red-500 text-2xl" />
      </div>
      <div class="w-[310px]">
          <span class="text-[0.78rem] text-[#535A78] dark:text-white"> Your teammate <b>{{ notification.data.user_birthday.profile.full_name }}</b> will be celebrating {{ notification.data.pronoun }} birthday on <b>{{ birthDay}}</b>.</span>
          <div class="text-xs text-gray-500 dark:text-black-400">{{currentDate}}</div>
      </div>
  </router-link>
</template>
<script setup lang="ts">
//npm
import { computed, type PropType } from 'vue';
import { setMonth, setDate } from 'date-fns'

// stores
import { authStore } from '@/stores/auth';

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

const notificationRedirectRoute = computed(() => {
  const route = {
    name: 'huddle.main',
    params: { huddle_id: props.notification.data.huddle_id, uuid: null }
  }

  const organization = authStore().organizations.find(
    (i: any) => i.organization_id == (props.notification.data.huddleUser || props.notification.data.huddle_user).organization_id
  )

  if (organization) {
    route.params.uuid = organization.uuid
  }

  return route
})


const birthDay = computed(() => {
  let date = new Date();
  date = setMonth(date, props.notification.data.user_birthday.profile.birth_month - 1)
  date = setDate(date, props.notification.data.user_birthday.profile.birth_day)
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
})
</script>