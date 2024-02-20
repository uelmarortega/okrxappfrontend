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
            <MovePriority :task="task" :huddle="huddle" />
            <DuplicateOption :task="task" @duplicate="close()"/>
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
import { computed, type PropType } from 'vue';
import { parseISO, startOfDay } from 'date-fns';
import { utcToZonedTime } from 'date-fns-tz';
import { ListGroup, ListGroupItem } from 'flowbite-vue'

// composables
import useTimezone from '@/composables/utils/useTimezone';

// stores
import { taskStore } from '@/stores/task/task';

// custom types
import type { Task } from '@/types/Task/Task';
import type { Huddle } from '@/types/Huddle/Huddle';

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';
import MovePriority from './components/MovePriority.vue'
import DuplicateOption from './components/DuplicateOption.vue';

const props = defineProps({
  task: {
    type: Object as PropType<Task>,
    required: true
  },
  isDone: {
    type: Boolean
  },
  huddle: {
    type: Object as PropType<Huddle>,
    required: true
  },
})

// computed
const dateHasPassed = computed(() => {
  return parseISO(props.task.start_date).getTime() < startOfDay(utcToZonedTime(new Date, useTimezone().getCurrentOrganizationTimezone())).getTime()
})

function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: 'Remove this task.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
    preConfirm: () => {
      return taskStore().delete(props.task.task_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      toast.success('Task removed successfully.', {
        position: 'top-right',
      })
    }
  })
}
</script>
<style lang="scss">
.shown {
  opacity: 1 !important;
}

.task-option {
  margin: 0px !important;

  .arrow {
    display: none;
  }

  .popover-body {
    padding: 0px;
  }

  .option-item {
    border-radius: 0px;
    text-align: left;
    display: block;
    width: 200px;
    background-color: inherit;
    border: 0px;
    color: inherit;

    &:hover {
      background-color: var(--light);
    }
  }
}
</style>
<style lang="scss" scoped>
.fa-check {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translate(0, -50%);
}
</style>