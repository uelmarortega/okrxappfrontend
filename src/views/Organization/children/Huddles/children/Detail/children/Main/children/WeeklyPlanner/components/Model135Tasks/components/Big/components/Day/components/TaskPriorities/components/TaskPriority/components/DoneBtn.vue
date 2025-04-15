<template>
  <div class="done-btn" v-tippy="`Mark as ${isDone ? 'todo' : 'done'}`">
    <button @click="done" class="btn border block dark:!border-white" :style="{ borderColor: color, color }">
      <Fa v-if="isDone" :icon="['fal', 'check']" class="dark:text-white" />
    </button>
  </div>
</template>
<script setup lang="ts">
// enums
import { ref, type PropType } from 'vue';

// stores
import { taskPriorityStore } from '@/stores/task/task_priority';

// types
import type { TaskPriority } from '@/types/Task/TaskPriority';

// enums
import TaskStatus from '@/enum/modules/task/TaskStatus';

const props = defineProps({
  taskPriority: {
    type: Object as PropType<TaskPriority>,
    required: true
  },
  isDone: {
    type: Boolean
  },
  color: {
    type: String,
    required: true
  },
})

// state
const form = ref(new Form({
  status: null
}))

let abortController: AbortController | null = null

// functions
function done() {
  if (abortController) {
    abortController.abort()
  }

  abortController = new AbortController()

  if (!props.isDone) {
    form.value.status = TaskStatus.Done
  } else {
    form.value.status = TaskStatus.Todo
  }

  taskPriorityStore().patch(props.taskPriority.task_priority_id, form.value, abortController, true)
  .then(() => {
    if (props.isDone) {
      toast.success('Task marked as Done', {
        position: 'top-right',
      })
    } else {
      toast.success('Task marked as Todo', {
        position: 'top-right',
      })
    }
  })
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