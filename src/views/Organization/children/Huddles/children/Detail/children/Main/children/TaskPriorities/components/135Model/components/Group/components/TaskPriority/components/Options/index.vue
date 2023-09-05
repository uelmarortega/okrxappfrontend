<template>
  <dropdown v-if="hasOptions" text="Bottom" placement="left">
    <template #trigger>
      <span class="cursor-pointer">
        <Fa :icon="['fas', 'ellipsis-h']"></Fa>
      </span>
    </template>
    <list-group>
      <list-group-item v-if="canBeMovedToASpecificDate" @click="moveDate">
        <template #prefix>
          <Fa :icon="['fal', 'calendar']"></Fa>
        </template>
        Move to Specific Date
      </list-group-item>
      <list-group-item v-if="canBeRemoved" @click="remove" class="!text-danger">
        <template #prefix>
          <Fa :icon="['fal', 'trash-alt']"></Fa>
        </template>
        Remove From Priorities
      </list-group-item>
    </list-group>
  </dropdown>
  <MoveToSpecificDate :taskPriority="taskPriority" ref="moveToSpecificDate" />
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue';
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import { isBefore, parseISO, startOfDay } from 'date-fns';
import Swal from 'sweetalert2';

// relative components
import MoveToSpecificDate from './components/MoveToSpecificDate.vue'
import { taskPriorityStore } from '@/stores/task/task_priority';

const props = defineProps({
  taskPriority: {
    type: Object,
    required: true
  },
})

// state
const moveToSpecificDate = ref(null)

// computed
const isDatePassed = computed(() => isBefore(parseISO(props.taskPriority.priority_date), startOfDay(new Date)))
const canBeRemoved = computed(() => !isDatePassed.value)
const canBeMovedToASpecificDate = computed(() => !props.taskPriority.has_catch_up)
const hasOptions = computed(() => canBeRemoved.value || canBeMovedToASpecificDate.value)

// functions
function moveDate() {
  if (moveToSpecificDate.value) {
    moveToSpecificDate.value.show()
  }
}

function remove() {
  Swal.fire({
    title: 'Are you sure?',
    text: "You can still add this task to your priorities.",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes, remove it!',
    showLoaderOnConfirm: true,
    allowOutsideClick: () => !Swal.isLoading(),
  }).then((result) => {
    if (result.isConfirmed) {
      taskPriorityStore().delete(props.taskPriority.task_priority_id)
        .then(() => {
          Swal.fire(
            'Removed!',
            'Task Priority Removed.',
            'success'
          )
        })

    }
  })
}
</script>