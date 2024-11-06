<template>
  <div>
    <div class="member" v-if="user">
      <UserAvatar :id="user.user_id" class="rounded-full hover:ring-2 hover:ring-green-300" :size="32" :user="user"
        v-tippy="{
      content: `<span class='capitalize text-sm'>${user.profile?.full_name} </br>(${user.profile?.role ? user.profile.role : 'Unassigned'}) </span>`,
      placement: 'top'
    }" />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import { userStore } from '@/stores/user';
import type { SessionAttendance } from '@/types/Session/SessionAttendance';

const props = defineProps({
  attendance: {
    type: Object as PropType<SessionAttendance>,
    required: true
  }
})

const user = computed(() => userStore().entries.find(i => i.user_id == props.attendance.user_id))
</script>

<style lang="scss" scoped>
.member {
  position: relative;

  &:hover {
    z-index: 1;
  }
}
</style>