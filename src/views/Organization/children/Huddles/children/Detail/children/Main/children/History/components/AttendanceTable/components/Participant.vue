<template>
  <div class="flex">
    <div class="mr-2" v-if="user">
      <div class="relative">
        <UserAvatar :user="user" />
        <div class="absolute bottom-0 right-0 h-[10px] w-[10px] rounded-full"
          :class="sessionAttendance.user_id == user.user_id && sessionAttendance.is_present ? 'bg-success' : 'bg-danger'"
          v-tippy="sessionAttendance.user_id == user.user_id && sessionAttendance.is_present ? 'Attended' : 'Did not attend'">
        </div>
      </div>
    </div>
    <div v-if="user">
      <div class="flex space-x-1">
        <div>
          {{ user.profile?.full_name }}
        </div>
        <div>
          <LeaveStatusIcon
            v-if="sessionAttendance.user_id == user.user_id && sessionAttendance.is_present === false && sessionAttendance.reason_for_absence"
            :leave_type="sessionAttendance.user_id == user.user_id && sessionAttendance.reason_for_absence === 'is_sick_leave' ? 'sick' : 'vacation'" />
        </div>
      </div>
      <div class="text-sm text-gray-500 text-ellipsis whitespace-nowrap overflow-hidden w-[170px] cursor-pointer dark:text-black-400"
        v-tippy="`${user.profile?.role}`">
        {{ user.profile?.role }}
      </div>
    </div>

    <div v-if="user" class="!ml-auto">
      <div class="rounded px-1 text-xs font-semibold"
        :class="sessionAttendance.user_id == user.user_id && sessionAttendance.is_present ? 'text-success bg-[#d9fbea]' : 'text-danger bg-[#ffe7e6]'">
        {{ sessionAttendance.user_id == user.user_id && sessionAttendance.is_present ? 'Attended' : 'Absent' }}
      </div>
    </div>

  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// store
import { userStore } from '@/stores/user';

// types
// import type { HuddleUser } from '@/types/Huddle/HuddleUser'
import type { SessionAttendance } from '@/types/Session/SessionAttendance';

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