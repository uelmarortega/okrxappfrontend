<template>
  <div class="flex" v-if="user">
    <div class="mr-2">
      <UserAvatar :user="user" />
    </div>
    <div>
      <div class="dark:text-white">{{ user.profile?.full_name }}</div>
      <div class="text-gray-500 text-sm dark:text-black-400">
        {{ user.profile?.role  }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// types
import type { OneOnOneUser } from '@/types/OneOnOne/OneOnOneUser';
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';
import { userStore } from '@/stores/user';

const props = defineProps({
  oneOnOneUser: {
    type: Object as PropType<OneOnOneUser>,
    required: true
  }
})

// computed
const user = computed(() => userStore().entries.find(i => i.user_id === props.oneOnOneUser.user_id))
</script>