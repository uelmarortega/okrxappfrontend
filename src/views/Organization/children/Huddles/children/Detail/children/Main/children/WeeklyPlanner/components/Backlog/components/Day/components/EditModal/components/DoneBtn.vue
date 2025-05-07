<template>
  <div class="done-btn" v-tippy="`Mark as ${isDone ? 'todo' : 'done'}`">
    <button @click="done" class="btn border dark:border-white" :class="(isDone ? 'border-success text-success' : '')">
      <Fa v-if="isDone" :icon="['fal', 'check']" />
    </button>
  </div>
</template>
<script setup lang="ts">
// enums
import { computed, ref, type PropType } from 'vue';

// stores
import { taskPriorityStore } from '@/stores/task/task_priority';

// types
import type { TaskPriority } from '@/types/Task/TaskPriority';

// enums
import TaskStatus from '@/enum/modules/task/TaskStatus';
import type { Task } from '@/types/Task/Task';
import { taskStore } from '@/stores/task/task';

const props = defineProps({
  task: {
    type: Object as PropType<Task>,
    required: true,
  },
  taskPriority: {
    type: Object as PropType<TaskPriority>,
  },
})

// state
const form = ref(new Form({
  status: null
}))

// computed
const isDone = computed(() => props.taskPriority ? (props.taskPriority.status === TaskStatus.Done || props.taskPriority.status === TaskStatus.Completed) : (props.task.status === TaskStatus.Done || props.task.status === TaskStatus.Completed))

let abortController: AbortController | null = null

// functions
async function done() {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  if (!isDone.value) {
    form.value.status = TaskStatus.Done
  } else {
    form.value.status = TaskStatus.Todo
  }

  if (props.taskPriority) {
    await taskPriorityStore().patch(props.taskPriority.task_priority_id, form.value, abortController, true)
  } else {
    await taskStore().patch(props.task.task_id, form.value, abortController, true)
  }

  if (isDone.value) {
    toast.success('Task marked as Done', {
      position: 'top-right',
    })
  } else {
    toast.success('Task marked as Todo', {
      position: 'top-right',
    })
  }
}

defineExpose({
  done
})
</script>
<style lang="scss" scoped>
.btn {
  padding: 0;
  border-radius: 50%;
  width: 20px;
  height: 20px;
}
</style>