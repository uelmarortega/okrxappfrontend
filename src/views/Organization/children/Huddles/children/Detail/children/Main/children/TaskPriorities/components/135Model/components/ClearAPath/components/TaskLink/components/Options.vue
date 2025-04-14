<template>
  <div>
    <dropdown text="Bottom" placement="left">
      <template #trigger>
        <span class="cursor-pointer px-1 dark:text-black-400 dark:hover:text-white">
          <Fa :icon="['fas', 'ellipsis-h']"></Fa>
        </span>
      </template>
      <list-group>
        <list-group-item @click="remove" class="hover:text-danger dark:bg-black-600">
          <template #prefix>
            <Fa :icon="['fal', 'trash-alt']"></Fa>
          </template>
          delete
        </list-group-item>
      </list-group>
    </dropdown>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import type { PropType } from 'vue';
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'

// custom types
import type { TaskLink } from '@/types/Task/TaskLink';
import { taskLinkStore } from '@/stores/task/task_link';

// types
const props = defineProps({
  taskLink: {
    type: Object as PropType<TaskLink>,
    required: true
  }
})

// functions
function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'This cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#4D11F6',
    cancelButtonColor: '#9ca3af',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return taskLinkStore().delete(props.taskLink.task_link_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Removed!', 'Task Removed.', 'success')
    }
  })
}
</script>
