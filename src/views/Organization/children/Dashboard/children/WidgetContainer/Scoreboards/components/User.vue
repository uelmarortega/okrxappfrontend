<template>
  <div v-if="user"
    class="border bg-white items-center ease-in-out duration-100 relative shadow-md rounded p-2 pl-3 mb-2 cursor-pointer">
    <div class="">
      <div class="grow relative h-[42px]">
        <div class="w-full flex items-center">
          <UserAvatar :user="user" :size="avatarSize" />
          <div class="font-medium grow text-ellipsis whitespace-nowrap overflow-hidden ml-2"
            v-tippy="{ content: `${user.profile?.full_name}`, placement: 'top' }">
            {{ user.profile?.full_name + ` (Me)` }}
            <Fa :icon="['fas', 'crown']" class="text-warning ml-1" />
            <div class="grow text-slate-400 text-[.7rem] relative text-ellipsis whitespace-nowrap overflow-hidden"
              v-tippy="{ content: `${user.profile?.role || 'Unassigned'}`, placement: 'top' }">
              {{ user.profile?.role || 'Unassigned' }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed } from 'vue';

//type
import type { User } from '@/types/User/User';

// store
import { userStore } from '@/stores/user'

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'

const props = defineProps({
  current_member: {
    type: Object as PropType<User>,
    default: null
  }
})

const avatarSize = 32
const user = computed(() =>
  userStore().entries.find((i: any) => i.user_id == props.current_member.user_id)
)


</script>