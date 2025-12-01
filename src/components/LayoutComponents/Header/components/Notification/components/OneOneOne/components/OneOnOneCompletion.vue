<template>
  <!-- @vue-ignore -->
  <router-link :to="notificationRedirectRoute" class="flex flex-row">
    <div class="w-[60px]">
      <img
        width="40"
        src="@/assets/images/notification/1on1/1on1_completed.svg"
        class="dark:bg-white rounded-full"
      />
    </div>
    <div class="w-[310px]">
      <span class="text-[0.78rem] text-[#535A78] dark:text-white"
        >You have completed the <b>{{ notification.data.one_on_one.name }}</b
        >. Check history.</span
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

  const organization = authStore().organizations.find((i: any) => i.organization_id == props.notification.data.one_on_one.organization_id)

  if (organization) {
    route.params.uuid = organization.uuid
  }

  return route
})
</script>
