<template>
  <div ref="target">
    <button v-if="!isCreating" @click="add" class="text-primary font-semibold py-3 dark:text-black-400 dark:hover:text-white">
      + Add Clear-a-Path
    </button>

    <div v-else-if="!form.busy">
      <div>
        <Select v-model="form.task_id" :options="taskOptions" size="sm" class="task-options"/>
      </div>
      <TaskSelector class="mt-3" :query="taskSelectorQuery" @selected="handleTaskSelected" />
    </div>
    <div v-else class="text-gray-500 flex">
      <Spinner color="purple" class="mr-2" />
      Creating Task...
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, onMounted, nextTick } from 'vue';
import { Spinner, Select } from 'flowbite-vue';

// custom types
import type { Task } from '@/types/Task/Task';

// common components
import TaskSelector from '@/components/atomic-design/organisms/Task/TaskSelector/index.vue'
import { taskLinkStore } from '@/stores/task/task_link';

const props = defineProps({
  tasks: {
    type: Array as PropType<Task[]>,
    required: true
  }
})

// state
const target = ref<HTMLElement>()
const isCreating = ref(false)
const form = ref(new Form({
  task_id: null,
  linked_task_id: null,
  type: 'roadblock',
  eager_loads: ['task.assignee.profile', 'linkedTask.assignee.profile'],
}))

// computed
const taskOptions = computed(() => props.tasks.map( i => ({ value: i.task_id.toString(), name: i.title })))
const taskSelectorQuery = computed(() => ({ exceptions: props.tasks.map(i => i.task_id) }))

// functions
function add() {
  isCreating.value = true

  nextTick(() => {
    target.value?.querySelector('input')?.focus()
  })
}
function handleTaskSelected(task: Task) {
  form.value.linked_task_id = task.task_id

  // store task link
  taskLinkStore().post(form.value)
  .then(() => {
    isCreating.value = false
  })
}

onMounted(() => {
  form.value.task_id = props.tasks[0]?.task_id
})
</script>