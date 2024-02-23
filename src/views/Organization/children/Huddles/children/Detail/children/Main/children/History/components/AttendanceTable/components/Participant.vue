<template>
  <div class="flex">
    <div class="mr-2" v-if="user">
      <div class="relative">
        <UserAvatar :user="user" />
        <div class="absolute bottom-0 right-0 h-[10px] w-[10px] rounded-full"
          :class="sessionAttendance.is_present ? 'bg-success' : 'bg-danger'" v-tippy="sessionAttendance.is_present ? 'Attended' : 'Did not attend'"></div>
      </div>
    </div>
    <div v-if="user">
      <div class="flex space-x-1">
        <div>
          {{ user.profile?.full_name }}
        </div>
        <div>
          <LeaveStatusIcon 
            v-if="sessionAttendance.is_present === false && sessionAttendance.reason_for_absence" 
            :leave_type="sessionAttendance.reason_for_absence === 'is_sick_leave' ? 'sick' : 'vacation'" 
          />
        </div>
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

// components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';
import LeaveStatusIcon from '@/components/atomic-design/molecules/User/LeaveStatusIcon.vue';

const props = defineProps({
  sessionAttendance: {
    type: Object as PropType<SessionAttendance>,
    required: true
  },
})

// computed
const user = computed(() => userStore().entries.find(i => i.user_id === props.sessionAttendance.user_id))
</script>