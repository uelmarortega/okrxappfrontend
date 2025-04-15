<template>
  <div>
    <button @click="searchSelectModal?.show()">
      <div v-tippy="'Set Assignee'" v-if="!assignee" class="p-1 dark:text-black-400 dark:hover:text-white">
        <Fa :icon="['fal', 'user-plus']" />
      </div>
      <UserAvatar v-tippy="assignee.profile?.full_name" v-else :user="assignee" />
    </button>

    <SearchSelectModal label="Select Assignee" @submit="handleSelectedUser" ref="searchSelectModal" />
  </div>
</template>
<script setup lang="ts">
import { userStore } from '@/stores/user';
import type { Task } from '@/types/Task/Task';
import { computed, ref, type PropType } from 'vue';

// common components
import SearchSelectModal from '@/components/atomic-design/molecules/User/SearchSelectModal.vue';
import type { User } from '@/types/User/User';
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue';
import { taskStore } from '@/stores/task/task';

const props = defineProps({
  task: {
    type: Object as PropType<Task>,
    required: true
  },
})

// state
const searchSelectModal = ref<InstanceType<typeof SearchSelectModal>>()

// computed
const assignee = computed(() => userStore().entries.find(i => i.user_id === props.task.assigned_user_id))

// functions
function handleSelectedUser(user: User) {
  const form = new Form({
    assigned_user_id: user.user_id
  })

  taskStore().patch(props.task.task_id, form, null, true)
}
</script>