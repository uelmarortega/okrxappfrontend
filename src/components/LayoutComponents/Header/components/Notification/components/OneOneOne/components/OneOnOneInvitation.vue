<template>
  <!-- @vue-ignore -->
  <router-link :to="notificationRedirectRoute" class="flex flex-row">
    <div class="w-[60px]">
      <UserAvatar :user="notifier" :size="45" class="w-[45px] h-[45px] items-center" />
    </div>
    <div class="w-[310px]">
      <span class="text-[0.78rem] text-[#535A78] dark:text-white" v-if="notifier"
        ><b>{{ notifier.profile.full_name }}</b> created
        <b>{{ notification.data.one_on_one.name }}</b> 1:1 meeting with you.</span
      >
      <span class="text-[0.78rem] text-[#535A78] dark:text-white" v-else
        >You have been assigned to a 1-on-1: <b>{{ notification.data.one_on_one.name }}</b></span
      >
      <div class="text-xs text-gray-500 dark:text-black-400">{{ currentDate }}</div>
    </div>
  </router-link>
</template>
<script setup lang="ts">
//npm
import { computed, type PropType } from 'vue'

// stores
import { authStore } from '@/stores/auth'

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
  const route = {
    name: 'one_on_one.main',
    params: { one_on_one_id: props.notification.data.one_on_one_id, uuid: null }
  }

  const organization = authStore().organizations.find(
    (i: any) => i.organization_id == props.notification.data.one_on_one.organization_id
  )

  if (organization) {
    route.params.uuid = organization.uuid
  }

  return route
})

const notifier = computed(() => {
  return props.notification.data.notifier
})
</script>
