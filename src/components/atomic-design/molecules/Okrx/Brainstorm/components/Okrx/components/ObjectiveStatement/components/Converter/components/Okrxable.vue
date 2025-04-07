<template>
  <div>
    <div v-if="okrx.okrxable_type == Model.User && user" class="flex items-center">
      <UserAvatar :user="user" />
      <div class="pl-2 dark:text-white">
        <div>
          {{ user.profile?.full_name }}
        </div>
        <div v-if="user.profile?.role" class="text-sm text-gray-500 dark:text-white">
          {{ user.profile?.role }}
        </div>
      </div>
    </div>
    <div v-else-if="users.length > 0" class="flex items-center">
      <UserAvatarGroup :users="users" />

      <div class="ml-2 dark:text-white">
        <div>
          {{ huddle?.name }}
        </div>
        <div class="text-sm text-gray-500 dark:text-black-400">
          {{ users.length }} participants
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// enums
import Model from '@/enum/modules/Model';
import type { Okrx } from '@/types/Okrx/Okrx';

// stores
import { huddleStore } from '@/stores/huddle/huddle';
import { huddleUserStore } from '@/stores/huddle/huddle_user';
import { userStore } from '@/stores/user';

// common components
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';
import UserAvatarGroup from '@/components/atomic-design/molecules/UserAvatarGroup.vue';

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  },
})

// computed
const huddle = computed(() => {
  if (props.okrx.okrxable_type == Model.Huddle) {
    return huddleStore().entries.find(i => i.huddle_id == props.okrx.okrxable_id)
  }
  return
})
const user = computed(() => {
  if (props.okrx.okrxable_type == Model.User) {
    return userStore().entries.find(i => i.user_id == props.okrx.okrxable_id)
  }
  return
})
const users = computed(() => {
  const huddle_users = huddleUserStore().entries.filter(i => i.huddle_id == props.okrx.okrxable_id)

  return userStore().entries.filter(i => huddle_users.find(j => j.user_id == i.user_id))
})

</script>