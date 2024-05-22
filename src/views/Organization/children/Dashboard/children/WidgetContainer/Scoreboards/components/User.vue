<template>
  <div v-if="user" class="border bg-white w-full rounded p-2 pl-3">
    <div class="flex items-center">
      <div class="">
        <UserAvatar :user="user" :size="avatarSize" />
      </div>
      <div class="ml-3 h-[42px]">
        <div class="">
          <div class=" w-full flex items-center">
            <div class="font-medium grow text-ellipsis whitespace-nowrap">
              {{ user.profile?.full_name + ` (Me)` }}
              <Fa :icon="['fas', 'crown']" class="text-warning" />
            </div>
          </div>
        </div>
        <div class="">
          <div class="grow text-slate-400 text-[.7rem] relative">
            <div class="flex items-center">
              <div class=" text-ellipsis whitespace-nowrap overflow-hidden w-[160px]"
                v-tippy="{ content: `${user.profile?.role || 'Unassigned'}`, placement: 'top' }">
                {{ user.profile?.role || 'Unassigned' }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, onMounted, computed } from 'vue';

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