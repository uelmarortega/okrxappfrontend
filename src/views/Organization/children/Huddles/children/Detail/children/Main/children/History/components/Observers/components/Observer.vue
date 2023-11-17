<template>
  <div class="flex border rounded p-2">
    <div class="mr-2" v-if="user">
      <div class="relative">
        <UserAvatar :user="user" />
        <div class="absolute bottom-0 right-0 h-[10px] w-[10px] rounded-full"
          :class="sessionAttendance.is_present ? 'bg-success' : 'bg-danger'" v-tippy="sessionAttendance.is_present ? 'Attended' : 'Did not attend'"></div>
      </div>
    </div>
    <div v-if="user">
      <div>
        {{ user.profile?.full_name }}
      </div>
      <div class="text-sm text-gray-500">
        {{ user.profile?.role }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { SessionAttendance } from '@/types/Session/SessionAttendance';
import { userStore } from '@/stores/user';
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';

const props = defineProps({
  sessionAttendance: {
    type: Object as PropType<SessionAttendance>,
    required: true
  },
})

// computed
const user = computed(() => userStore().entries.find(i => i.user_id === props.sessionAttendance.user_id))
</script>