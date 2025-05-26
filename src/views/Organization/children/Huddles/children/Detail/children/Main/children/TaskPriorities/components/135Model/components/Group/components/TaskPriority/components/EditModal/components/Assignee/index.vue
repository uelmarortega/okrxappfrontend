<template>
  <div>
    <div>
      <p class="text-sm text-gray-600 dark:text-black-400" v-if="!isTaskPreview">Assignee</p>
      <Dropdown dontCloseOnContentClick :align="isTaskPreview ? 'right' : 'left'" width="280px">
        <template #trigger>
          <button class="flex py-1">
            <div class="cursor-pointer flex">
              <!-- @vue-ignore -->
              <UserAvatar v-if="user?.profile" :user="user" :size="isTaskPreview ? 30 : 35" class="items-center"
                :class="isTaskPreview ? 'w-[30px] h-[30px]' : 'w-[35px] h-[35px] '" />
            </div>
          </button>
        </template>
        <template #content>
          <div class="p-1 w-[280px] ">
            <div class="flex items-center p-1 pl-2 rounded-md">
              <Dropdown dontCloseOnContentClick align="bottom" width="220px">
                <template #trigger>
                  <div class="flex py-1">
                    <div class="cursor-pointer flex items-center gap-2" v-if="user?.profile">
                      <SearchSelect :selected-user="user" @selected-item="handleSelectedUser" />
                    </div>
                  </div>
                </template>
              </Dropdown>

            </div>

          </div>
        </template>
      </Dropdown>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { type PropType, computed, onMounted, ref } from 'vue'
import { useToast } from 'vue-toast-notification'
import 'vue-toast-notification/dist/theme-sugar.css'
// types
import type { TaskPriority } from '@/types/Task/TaskPriority';
import type { Task } from '@/types/Task/Task';
import type { User } from '@/types/User/User';
// common components
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import SearchSelect from './components/SearchSelect.vue'
//store
import { taskStore } from '@/stores/task/task'
import { userStore } from '@/stores/user';
import { taskPriorityStore } from '@/stores/task/task_priority';

const props = defineProps({
  taskPriority: {
    type: Object as PropType<TaskPriority>,
    required: true
  },
  isTaskPreview: Boolean
})

const form = ref<Form>(new Form({
  assigned_user_id: null,
  eager_load: ['user.profile']
}))

const taskPriorityForm = ref<Form>(new Form({
  user_id: null
}))

const task = computed(() =>
  taskStore().entries.find((i: Task) => i.task_id === props.taskPriority.task_id)
)

const user = computed(() =>
  userStore().entries.find((i: User) => i.user_id === task.value?.assigned_user_id)
)

function handleSelectedUser(data: User) {
  form.value.assigned_user_id = data.user_id
  taskPriorityForm.value.user_id = data.user_id
  taskStore().patch(task.value!.task_id, form.value, null, true)
  taskPriorityStore().patch(props.taskPriority.task_priority_id, taskPriorityForm.value, null, true).then(() => {
    useToast().success('Task has been updated successfully.', { position: 'top-right' })
  })
}

onMounted(() => {
  userStore().find(task.value!.assigned_user_id, {
    eager_loads: [
      'profile',
    ]
  })
})

</script>