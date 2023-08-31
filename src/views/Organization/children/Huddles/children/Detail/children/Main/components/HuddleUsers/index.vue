<template>
  <div>
    <HuddleUser class="mb-3" :huddle-user="huddle_user" v-for="huddle_user in huddleUsers" :key="huddle_user.huddle_user_id" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, onMounted } from 'vue';

// store
import { authStore } from '@/stores/auth';
import { huddleUserStore } from '@/stores/huddle/huddle_user';

// relative components
import HuddleUser from './components/HuddleUser.vue';

const props = defineProps({
  huddle: {
    type: Object,
    required: true
  }
})

// computed
const huddleUsers = computed(() => huddleUserStore().entries.filter((i:any) => i.huddle_id == props.huddle.huddle_id) )
const auth = computed(() => authStore().user)

onMounted(() => {
  const authHuddleUser = huddleUsers.value.find((i:any) => i.user_id === auth?.value?.user_id)

  if (authHuddleUser) {
    huddleUserStore().setCurrentUser(authHuddleUser.user_id)
  } else if (huddleUsers.value.length > 0) {
    huddleUserStore().setCurrentUser(huddleUsers.value[0].user_id)
  }
})

</script>