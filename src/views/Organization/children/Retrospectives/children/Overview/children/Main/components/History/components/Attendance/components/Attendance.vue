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

// types
import type { SessionAttendance } from '@/types/Session/SessionAttendance';
import type { RetrospectiveUser } from '@/types/Retrospective/RetrospectiveUser';

// stores
import { userStore } from '@/stores/user';

// atomic components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

const props = defineProps({
  participant: {
    type: Object as PropType<SessionAttendance|RetrospectiveUser>,
    required: true
  }
})

const user = computed(() => userStore().entries.find(i => i.user_id == props.participant.user_id))
</script>

<style lang="scss" scoped>
.member {
  position: relative;

  &:hover {
    z-index: 1;
  }
}
</style>