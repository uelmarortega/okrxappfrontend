<template>
  <div class="options" :class="isShown ? 'shown' : ''">
    <Popper @show="isShown = true" @hide="handleHide" ref="popper" trigger="click-to-toggle" placement="right-start"
      :popperProps="{ class: 'shadow-lg rounded z-20 no-arrow' }">
      <template #trigger>
        <button ref="btn" class="btn btn-sm bg-white text-gray-800 px-1 rounded border dark:bg-black-700 dark:border-gray-600">
          <Fa :icon="['fas', 'ellipsis-h']" class="dark:text-black-400" />
        </button>
      </template>
      <template #default="{ close }">
        <div>
          <list-group class="dark:!bg-black-700">
            <list-group-item v-if="!hasCatchUp" @click="$emit('done'); close();" class="dark:hover:!bg-gray-700">
              <template #prefix>
                <Fa :icon="['fal', (isDone ? 'circle-check' : 'circle')]" />
              </template>
              Mark as {{!isDone ? 'Done' : 'Todo'}}
            </list-group-item>
            <list-group-item @click="$emit('edit'); close()" class="dark:hover:!bg-gray-700">
              <template #prefix>
                <Fa :icon="['fal', 'pen']"></Fa>
              </template>
              Edit
            </list-group-item>
            <MovePriority v-if="!taskPriority.has_catch_up" :taskPriority="taskPriority" />
            <TransferToDate v-if="!taskPriority.has_catch_up" :task-priority="taskPriority" @close="close" />
            <ColorOption v-if="task" :task="task" @close="close" />
            <DuplicateOption v-if="!dateHasPassed && !taskPriority.has_catch_up" :taskPriority="taskPriority" @duplicate="close()" />
            <list-group-item @click="remove" class="!text-danger dark:hover:!bg-gray-700">
              <template #prefix>
                <Fa :icon="['fal', 'trash-alt']"></Fa>
              </template>
              Remove
            </list-group-item>
          </list-group>
        </div>
      </template>
    </Popper>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ListGroup, ListGroupItem } from 'flowbite-vue'
import { computed, ref, type PropType } from 'vue';
import { utcToZonedTime } from 'date-fns-tz';
import { parseISO, startOfDay } from 'date-fns';

// custom types
import type { TaskPriority } from '@/types/Task/TaskPriority';

// composables
import useTimezone from '@/composables/utils/useTimezone';

// stores
import { taskPriorityStore } from '@/stores/task/task_priority';
import { taskStore } from '@/stores/task/task';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';

// relative components
import DuplicateOption from './components/DuplicateOption.vue';
import MovePriority from './components/MovePriority.vue';
import ColorOption from '../../../../../../../../../../../Backlog/components/Day/components/Task/components/Options/components/ColorOption/index.vue'
import TransferToDate from './components/TransferToDate.vue';

const props = defineProps({
  taskPriority: {
    type: Object as PropType<TaskPriority>,
    required: true
  },
  hasCatchUp: {
    type: Boolean,
  },
  isDone: {
    type: Boolean
  },
})

// refs
const isShown = ref(false)

// computed
const task = computed(() => taskStore().entries.find(i => i.task_id === props.taskPriority.task_id))
const dateHasPassed = computed(() => {
  return parseISO(props.taskPriority.priority_date).getTime() < startOfDay(utcToZonedTime(new Date, useTimezone().getCurrentOrganizationTimezone())).getTime()
})

// functions
function handleHide() {
  setTimeout(() => {
    isShown.value = false
  }, 100)
}
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'Remove this task from the priorities.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return taskPriorityStore().delete(props.taskPriority.task_priority_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Removed!', 'OKRx Removed.', 'success')
    }
  })
}
</script>