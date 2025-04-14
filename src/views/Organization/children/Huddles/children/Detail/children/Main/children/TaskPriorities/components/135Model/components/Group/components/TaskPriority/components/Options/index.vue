<template>
  <div>
    <dropdown v-if="hasOptions" text="Bottom" placement="left">
      <template #trigger>
        <span class="cursor-pointer dark:text-white">
          <Fa :icon="['fas', 'ellipsis-h']"></Fa>
        </span>
      </template>
      <list-group>
        <list-group-item v-if="canBeMovedToASpecificDate" @click="moveDate" class="dark:bg-black-600">
          <template #prefix>
            <Fa :icon="['fal', 'calendar']"></Fa>
          </template>
          Move to Specific Date
        </list-group-item>
        <list-group-item @click="$emit('edit')" class="dark:bg-black-600">
          <template #prefix>
            <Fa :icon="['fal', 'edit']"></Fa>
          </template>
          Edit Task
        </list-group-item>
        <list-group-item @click="matchScoreboard" class="dark:bg-black-600">
          <template #prefix>
            <AiHelpIcon />
          </template>
          Match Scoreboard
        </list-group-item>
        <list-group-item v-if="canBeRemoved" @click="remove" class="!text-danger dark:bg-black-600">
          <template #prefix>
            <Fa :icon="['fal', 'trash-alt']"></Fa>
          </template>
          Remove From Priorities
        </list-group-item>
      </list-group>
    </dropdown>
    <MoveToSpecificDate :taskPriority="taskPriority" ref="moveToSpecificDate" />
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue'
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import { parseISO, startOfDay, startOfWeek } from 'date-fns'
import Swal from 'sweetalert2'

// common components
import AiHelpIcon from '@/components/atomic-design/atoms/icons/AI/AiHelp.vue'

// store
import { huddleStore } from '@/stores/huddle/huddle'

// relative components
import MoveToSpecificDate from './components/MoveToSpecificDate.vue'
import { taskPriorityStore } from '@/stores/task/task_priority'

const props = defineProps({
  taskPriority: {
    type: Object,
    required: true
  },
  firstDateInWeek: {
    type: String
  }
})

// state
const moveToSpecificDate: any = ref(null)

// computed
// const isDatePassed = computed(() =>
//   isBefore(parseISO(props.taskPriority.priority_date), startOfDay(new Date()))
// )
const huddle = computed(() =>
  huddleStore().entries.find((i: any) => i.huddle_id == props.taskPriority.huddle_id)
)

const isDatePassed = computed(() => {
  const parsedDate = parseISO(props.taskPriority.priority_date);
  const today = new Date();

  if (huddle.value?.task_frequency === 'daily') {
    return startOfDay(today).getTime() > parsedDate.getTime();
  }

  // For non-daily task frequencies, check if the date is before the start of this week
  const startOfThisWeek = startOfWeek(today, { weekStartsOn: 1 });
  return parseISO(props.firstDateInWeek!) < startOfThisWeek;
});


const canBeRemoved = computed(() => !isDatePassed.value)
const canBeMovedToASpecificDate = computed(() => !props.taskPriority.has_catch_up)
const hasOptions = computed(() => canBeRemoved.value || canBeMovedToASpecificDate.value)

// methods
function moveDate() {
  if (moveToSpecificDate.value) {
    moveToSpecificDate.value.show()
  }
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
      return taskPriorityStore().delete(props.taskPriority.task_priority_id)
    }
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire('Removed!', 'Task Priority Removed.', 'success')
    }
  })
}
function matchScoreboard() {
  taskPriorityStore().insert({
    task_priority_id: props.taskPriority.task_priority_id,
    is_suggesting_scoreboards: true
  })
}
</script>
