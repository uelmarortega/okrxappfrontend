<template>
  <div class="p-3 bg-white dark:bg-black-700 rounded-b border-t dark:border-t-gray-600 flex">
    <div class="flex" v-if="okrx.okrxable_type == 'user' && user">
      <UserAvatar :user="user" />
      <div class="ml-2">
        <div class="dark:text-white">{{ user.profile?.full_name }}</div>
        <div v-if="user.profile?.role" class="text-gray-500 dark:text-black-400">{{ user?.profile?.role ? user.profile.role : 'Unassigned' }}
        </div>
      </div>
    </div>
    <div v-else-if="okrx.okrxable_type == 'huddle' && huddle">
      <Spinner color="purple" v-if="isLoading" class="mx-auto" size="10" />
      <div v-else class="flex items-center">
        <div v-if="huddleUsers.length > 0" class="mr-2">
          <UserAvatarGroup :users="huddleUsers" />
        </div>
        <div class="dark:text-white">
          {{ huddle.name }}
          <div class="text-sm text-gray-400 dark:text-black-400">
            {{ huddle.huddle_users_count }} member{{ huddle.huddle_users_count > 1 ? 's' : '' }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted, ref, type PropType } from 'vue'
import { Spinner } from 'flowbite-vue'

// types
import type { Okrx } from '@/types/Okrx/Okrx'
import { huddleStore } from '@/stores/huddle/huddle'
import { userStore } from '@/stores/user'
import type { Huddle } from '@/types/Huddle/Huddle'
import type { User } from '@/types/User/User'

// common components
import UserAvatar from '../../../UserAvatar.vue'
import UserAvatarGroup from '../../../UserAvatarGroup.vue'

const props = defineProps({
  okrx: {
    type: Object as PropType<Okrx>,
    required: true
  }
})

// refs
const isLoading = ref(false)

// computed
const huddle = computed(() =>
  huddleStore().entries.find((huddle: Huddle) => huddle.huddle_id == props.okrx.okrxable_id)
)
const huddleUsers = computed(() => huddle.value?.limited_huddle_users?.map(i => i.user) || [])
const user = computed(() =>
  userStore().entries.find((user: User) => user.user_id == props.okrx.okrxable_id)
)

// function
function fetchHuddle() {
  isLoading.value = true
  huddleStore().find(props.okrx.okrxable_id, {
    eager_loads: ['limitedHuddleUsers.user.profile'],
    eager_load_counts: ['huddleUsers'],
  }, null, true)
  .then(() => {
    isLoading.value = false
  })
}

onMounted(() => {
  if (props.okrx.okrxable_type == 'huddle') {
    fetchHuddle()
  }
})
</script>
