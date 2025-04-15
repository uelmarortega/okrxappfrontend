<template>
  <div class="done-btn">
    <button @click="done" class="btn border block dark:!border-white" :style="{ borderColor: color, color }">
      <Fa v-if="isDone" :icon="['fal', 'check']" class="dark:text-white" />
    </button>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue';

// enums
import TaskStatus from '@/enum/modules/task/TaskStatus';

// stores
import { taskStore } from '@/stores/task/task';

// custom types
import type { Task } from '@/types/Task/Task';

const props = defineProps({
  task: {
    type: Object as PropType<Task>,
    required: true,
  },
  isDone: {
    type: Boolean,
  },
  color: {
    type: String,
    required: true,
  },
})

// refs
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

  taskStore().patch(props.task.task_id, form.value, abortController, true)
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