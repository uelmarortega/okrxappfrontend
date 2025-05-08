<template>
  <div class="options" :class="isShown ? 'shown' : ''">
    <Popper ref="popper" @show="isShown = true" @hide="handleHide" trigger="click-to-toggle" placement="right-start"
      :popperProps="{ class: 'shadow-lg rounded z-20 no-arrow' }">
      <template #trigger>
        <button ref="btn" class="btn btn-sm bg-white text-gray-800 px-1 rounded border dark:bg-black-700 dark:border-gray-600">
          <Fa :icon="['fas', 'ellipsis-h']" class="dark:text-black-400" />
        </button>
      </template>
      <template #default="{ close }">
        <div>
          <list-group class="dark:!bg-black-700">
            <list-group-item @click="$emit('done'); close();" class="dark:hover:!bg-gray-700">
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
            <MovePriority :task="task" :huddle="huddle" />
            <TransferToDate :task="task" @close="close" />
            <ColorOption :task="task" @close="close" /> 
            <DuplicateOption v-if="!dateHasPassed" :task="task" @duplicate="close()"/>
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
import { computed, ref, type PropType } from 'vue';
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
import ColorOption from './components/ColorOption/index.vue'
import TransferToDate from './components/TransferToDate.vue';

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

// refs
const isShown = ref(false)

// computed
const dateHasPassed = computed(() => {
  return parseISO(props.task.start_date).getTime() < startOfDay(utcToZonedTime(new Date, useTimezone().getCurrentOrganizationTimezone())).getTime()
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
    text: 'Remove this task.',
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
      toast.success('Task removed successfully.', {
        position: 'top-right',
      })
    }
  })
}
</script>
<style lang="scss">
.shown {
  display: block!important;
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