<template>
  <div class="handle border-b flex dark:border-b-gray-600">
    <div class="p-2 px-3 task-main-info">
      <div class="flex">
        <div class="mr-2" v-if="task.type == 'power-move'">
          <PowerMoveIcon class="!relative" width="10" />
        </div>
        <div class="point-this truncate hover:text-primary dark:text-white">
          {{ task.title }}
        </div>
      </div>
    </div>
    <div class=" okrx-column border-l p-2 dark:border-l-gray-600">
      <span class="text-muted dark:text-black-400" v-if="powerMoves.length == 0">No OKRx</span>
      <div v-else>
        <PowerMove class="mr-4 mb-2" v-for="power_move in powerMoves" :key="power_move.power_move_id"
          :powerMove="power_move" />
      </div>
    </div>
    <div class="frequency-column p-2">
      <span class="dark:text-black-400" v-if="task.frequency">{{ task.frequency }}</span>
      <span class="text-muted dark:text-black-400" v-else>No Frequency</span>
    </div>
    <div class="assignee-column p-2">
      <div class="flex">
        <div class="mx-auto">
          <UserAvatar v-if="user" class="rounded-full hover:ring-2 hover:ring-green-300 hover:z-[1]" :size="30"
            :user="user" v-tippy="{
              content: `<span class='capitalize text-sm'>${user?.profile?.full_name} </br>(${user?.profile?.role ? user.profile.role : 'Unassigned'}) </span>`,
              placement: 'top'
            }" />
        </div>
      </div>
    </div>
    <div class="option-column p-2">
      <Dropdown align="right">
        <template #trigger>
          <button class="hover:text-gray-700 text-gray-500 dark:text-black-400 dark:hover:text-white">
            <Fa :icon="['fas', 'ellipsis-h']"></Fa>
          </button>
        </template>
        <template #content>
          <list-group>
            <list-group-item @click="edit" class="dark:bg-black-600">
              <template #prefix>
                <Fa :icon="['fal', 'pen']"></Fa>
              </template>
              Edit
            </list-group-item>
            <list-group-item @click="remove" class="!text-danger dark:bg-black-600">
              <template #prefix>
                <Fa :icon="['fal', 'trash-alt']"></Fa>
              </template>
              Delete
            </list-group-item>
          </list-group>
        </template>
      </Dropdown>
    </div>
    <!-- using the task object due to similarity of in taskpriority -->
    <!-- @vue-ignore -->
    <EditModal ref="editModal" :task-priority="task" />
  </div>

  <EditModal ref="editModal" v-if="task_priority" :task-priority="task_priority" />
</template>

<script setup lang="ts">
// npm dependencies
import { computed, type PropType, ref } from 'vue'
import { ListGroup, ListGroupItem } from 'flowbite-vue'
import Swal from 'sweetalert2'

// types
import type { Task } from '@/types/Task/Task';

// store
import { powerMoveStore } from '@/stores/power_moves/power_move'
import { userStore } from '@/stores/user';
import { taskStore } from '@/stores/task/task'
import { taskPriorityStore } from '@/stores/task/task_priority'

// common components
import PowerMoveIcon from '@/components/atomic-design/atoms/icons/huddle/PowerMove.vue'
import UserAvatar from '@/components/atomic-design/molecules/UserAvatar.vue'
import Dropdown from '@/components/atomic-design/atoms/Dropdown.vue'

// relative components
import PowerMove from './components/PowerMove/index.vue'
import EditModal from '@/views/Organization/children/Huddles/children/Detail/children/Main/children/TaskPriorities/components/135Model/components/Group/components/TaskPriority/components/EditModal.vue'

const props = defineProps({
  task: {
    type: Object as PropType<Task>,
    required: true
  },
})

const editModal = ref<InstanceType<typeof EditModal>>()
const powerMoves = computed(() =>
  powerMoveStore().entries.filter((i: any) => i.task_id === props.task.task_id)
)

const task_priority = computed(() => taskPriorityStore().entries.find((i: any) => i.task_id === props.task.task_id))

const user = computed(() =>
  userStore().entries.find((i: any) => i.user_id === props.task.assigned_user_id)
)

function edit() {
  editModal.value?.show()
}

function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'You can still add this task to your priorities.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return taskStore().delete(props.task.task_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Removed!', 'Task Priority Removed.', 'success')
    }
  })
}
</script>

<style lang="scss" scoped>
.task-main-info {
  width: calc(100% - 600px);
}

.okrx-column {
  width: 250px;
}

.frequency-column {
  width: 150px;
}

.assignee-column {
  width: 150px;
}

.option-column {
  width: 50px;
}
</style>