<template>
  <div class="options" :class="true ? 'shown' : ''">
    <Popper ref="popper" trigger="click-to-toggle" placement="right-start"
      :popperProps="{ class: 'shadow-lg rounded z-20 no-arrow' }">
      <template #trigger>
        <button ref="btn" class="btn btn-sm bg-white text-gray-500 hover:text-gray-800 px-2">
          <Fa :icon="['fas', 'ellipsis-h']" />
        </button>
      </template>
      <template #default="{ close }">
        <div>
          <list-group>
            <list-group-item @click="$emit('done'); close();">
              <template #prefix>
                <Fa :icon="['fal', (isDone ? 'circle-check' : 'circle')]" />
              </template>
              Mark as Done
            </list-group-item>
            <list-group-item @click="$emit('edit'); close()">
              <template #prefix>
                <Fa :icon="['fal', 'pen']"></Fa>
              </template>
              Edit
            </list-group-item>
            <MovePriority :taskPriority="taskPriority" />
            <DuplicateOption :taskPriority="taskPriority" @duplicate="close()" />
            <list-group-item @click="remove" class="!text-danger">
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
import { computed, type PropType } from 'vue';
import { utcToZonedTime } from 'date-fns-tz';
import { parseISO, startOfDay } from 'date-fns';

// custom types
import type { TaskPriority } from '@/types/Task/TaskPriority';

// composables
import useTimezone from '@/composables/utils/useTimezone';

// stores
import { taskPriorityStore } from '@/stores/task/task_priority';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';

// relative components
import DuplicateOption from './components/DuplicateOption.vue';
import MovePriority from './components/MovePriority.vue';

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

// computed
const dateHasPassed = computed(() => {
  return parseISO(props.taskPriority.priority_date).getTime() < startOfDay(utcToZonedTime(new Date, useTimezone().getCurrentOrganizationTimezone())).getTime()
})

// functions
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'Remove this task from the priorities.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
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