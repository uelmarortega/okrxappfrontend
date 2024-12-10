<template>
  <Button disabled v-if="taskPriority.has_catch_up" size="xs" class="!py-1 px-2 rounded-sm task-placeholder"
    :class="taskPriority.status">
    <span class="mr-2 capitalize">
      {{ taskPriority.status }}
    </span>
  </Button>
  <Popper v-else ref="popper" trigger="click-to-toggle">
    <template #trigger>
      <button size="xs" class="py-1 px-2 task-placeholder capitalize" :class="taskPriority.status">
        <span class="mr-2">
          {{ taskPriority.status }}
        </span>
        <Fa :icon="['fal', 'chevron-down']" />
      </button>
    </template>
    <template #default="{ close }">
      <div class="w-[200px] capitalize text-base">
        <list-group-item :disabled="status == taskPriority.status" @click="updateStatus(status); close()"
          v-for="status in taskStatuses" :key="status">
          {{ status }}
        </list-group-item>
      </div>
    </template>
  </Popper>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'
import { Button } from 'flowbite-vue'
import { ListGroupItem } from 'flowbite-vue'

// store
import { taskPriorityStore } from '@/stores/task/task_priority'
import { huddleStore } from '@/stores/huddle/huddle'

// enum
import Enum from '@/enum'

// composables
import { onMounted, ref } from 'vue'

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';

const props = defineProps({
  taskPriority: {
    type: Object,
    required: true
  }
})

// state
const form = ref<Form>(
  new Form({
    status: null
  })
)

// computed
const taskStatuses = Object.values(Enum.Task.TaskStatus)
const huddle = computed(() =>
  huddleStore().entries.find((i: any) => i.huddle_id == props.taskPriority.huddle_id)
)
function updateStatus(status: any) {
  form.value.status = status
  taskPriorityStore()
    .patch(props.taskPriority.task_priority_id, form.value, null, true)
    .then(() => {
      form.value.reset()
    })
}

onMounted(() => {
  form.value.status = props.taskPriority.status

  //automatically set task_frequency if weekly or daily and make sure 
  //NOT currently DONE, COMPLETED, INPROGRESS, FOR REVIEW, TODO
  if (
    huddle.value?.task_frequency === 'weekly' &&
    props.taskPriority.status !== Enum.Task.TaskStatus.Done &&
    props.taskPriority.status !== Enum.Task.TaskStatus.Completed &&
    props.taskPriority.status !== Enum.Task.TaskStatus.ForReview &&
    props.taskPriority.status !== Enum.Task.TaskStatus.InProgress &&
    props.taskPriority.status !== Enum.Task.TaskStatus.Todo &&
    props.taskPriority.status !== Enum.Task.TaskStatus.ThisWeek
  ) {
    updateStatus(Enum.Task.TaskStatus.ThisWeek);
  }

  if (
    huddle.value?.task_frequency === 'daily' &&
    props.taskPriority.status !== Enum.Task.TaskStatus.Done &&
    props.taskPriority.status !== Enum.Task.TaskStatus.Completed &&
    props.taskPriority.status !== Enum.Task.TaskStatus.ForReview &&
    props.taskPriority.status !== Enum.Task.TaskStatus.InProgress &&
    props.taskPriority.status !== Enum.Task.TaskStatus.Todo &&
    props.taskPriority.status !== Enum.Task.TaskStatus.Today
  ) {
    updateStatus(Enum.Task.TaskStatus.Today);
  }
})
</script>
