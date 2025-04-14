<template>
  <div ref="target">
    <div v-if="!form.busy">
      <TaskSelector class="mt-3" :query="taskSelectorQuery" @selected="handleTaskSelected" @cancel="$emit('cancel')"/>
    </div>
    <div v-else class="text-gray-500 flex dark:text-black-400">
      <Spinner color="purple" class="mr-2" />
      Creating Task...
    </div>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { ref, type PropType, computed, onMounted } from 'vue';
import { Spinner } from 'flowbite-vue';

// custom types
import type { Task } from '@/types/Task/Task';

// common components
import TaskSelector from '@/components/atomic-design/organisms/Task/TaskSelector/index.vue'
import { taskLinkStore } from '@/stores/task/task_link';

const props = defineProps({
  task: {
    type: Object as PropType<Task>,
    required: true
  }
})

const emit = defineEmits(['cancel'])
// state
const target = ref<HTMLElement>()
const form = ref(new Form({
  task_id: null,
  linked_task_id: null,
  type: 'roadblock',
  eager_loads: ['task.assignee.profile', 'linkedTask.assignee.profile'],
}))

// computed
const taskSelectorQuery = computed(() => ({ exceptions: props.task.task_id }))

function handleTaskSelected(task: Task) {
  form.value.linked_task_id = task.task_id

  // store task link
  taskLinkStore().post(form.value)
  .then(() => {
    emit('cancel')
  })
}

onMounted(() => {
  form.value.task_id = props.task.task_id
})
</script>