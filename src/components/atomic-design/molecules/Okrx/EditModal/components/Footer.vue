<template>
  <div class="p-3 bg-white rounded-b border-t flex">
    <div class="flex" v-if="okrx.okrxable_type == 'user' && user">
      <UserAvatar :user="user" />
      <div class="ml-2">
        <div>{{ user.profile?.full_name }}</div>
        <div v-if="user.profile?.role" class="text-gray-500">{{ user?.profile?.role ? user.profile.role : 'Unassigned' }}
        </div>
      </div>
    </div>
    <div v-else-if="okrx.okrxable_type == 'huddle' && huddle">
      {{ huddle.name }}
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import { huddleStore } from '@/stores/huddle/huddle'
import { userStore } from '@/stores/user'
import type { Huddle } from '@/types/Huddle/Huddle'
import type { User } from '@/types/User/User'
import UserAvatar from '../../../UserAvatar.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// computed
const huddle = computed(() =>
  huddleStore().entries.find((huddle: Huddle) => huddle.huddle_id == props.okrx.okrxable_id)
)
const user = computed(() =>
  userStore().entries.find((user: User) => user.user_id == props.okrx.okrxable_id)
)
</script>
