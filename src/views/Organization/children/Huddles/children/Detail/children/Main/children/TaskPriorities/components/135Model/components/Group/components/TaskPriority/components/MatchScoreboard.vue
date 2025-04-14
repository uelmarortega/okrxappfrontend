<template>
  <div class="border-t pt-3 mt-3 dark:border-t-gray-600">
    <MatchScoreboard v-show="!form.busy" :form="form" :huddleId="taskPriority.huddle_id" :userId="taskPriority.user_id" @selected="handleSelected" @close="handleClose"
      :task-title="task.title" closeable />
    <div v-if="form.busy" class="flex">
      <div class="mx-auto">
        <Spinner color="purple" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType } from 'vue';
import { Spinner } from 'flowbite-vue';

// custom types
import type { Task } from '@/types/Task/Task';
import type { TaskPriority } from '@/types/Task/TaskPriority';
import type { Okrx } from '@/types/Okrx/Okrx';

// relative components
import MatchScoreboard from '../../../components/Create/components/MatchScoreboard/index.vue'
import { taskStore } from '@/stores/task/task';
import { taskPriorityStore } from '@/stores/task/task_priority';

const props = defineProps({
  task: {
    type: Object as PropType<Task>,
    required: true
  },
  taskPriority: {
    type: Object as PropType<TaskPriority>,
    required: true
  },
  closeable: {
    type: Boolean
  }
})

// refs
const form = ref(new Form({
  okrx_ids: []
}))

// functions
function submit() {
  taskStore().assignOkrxScoreboards(props.task.task_id, form.value)
  .then(() => {
    taskPriorityStore().insert({
      task_priority_id: props.taskPriority.task_priority_id,
      is_suggesting_scoreboards: false
    })
  })
}
function handleClose() {
  taskPriorityStore().insert({
      task_priority_id: props.taskPriority.task_priority_id,
      is_suggesting_scoreboards: false
    })
}
function handleSelected(okrx: Okrx) {
  form.value.okrx_ids = [okrx.okrx_id]
  submit()
}
</script>