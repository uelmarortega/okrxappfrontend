<template>
  <UserDetails v-if="winWinClientPoc.user_id && user" :user="user" />
  <div v-else>
    <div class="dark:text-white">
      {{ winWinClientPoc.first_name + ' ' + winWinClientPoc.last_name }}
    </div>
    <div class="text-sm text-gray-500 dark:text-black-400">
      {{ winWinClientPoc.role }}
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, type PropType } from 'vue';

// stores
import { userStore } from '@/stores/user';

// custom types
import type { WinWinClientPoc } from '@/types/WinWinReport/WinWinClientPoc';

// relative components
import UserDetails from './UserDetails.vue'

const props = defineProps({
  winWinClientPoc: {
    type: Object as PropType<WinWinClientPoc>,
    required: true
  }
})

// computed
const user = computed(() => userStore().entries.find(i => i.user_id === props.winWinClientPoc.user_id))
</script>