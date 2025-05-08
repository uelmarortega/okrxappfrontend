<template>
  <list-group-item @click="duplicate" :disabled="form.busy" class="dark:hover:!bg-gray-700">
    <template #prefix>
      <Fa :icon="['fal', 'clone']"></Fa>
    </template>
    Duplicate
  </list-group-item>
</template>
<script setup lang="ts">
// npm dependencies
import { ListGroupItem } from 'flowbite-vue'
import { computed, ref, type PropType } from 'vue';

// custom types
import type { TaskPriority } from '@/types/Task/TaskPriority';
import { taskStore } from '@/stores/task/task';
import { taskPriorityStore } from '@/stores/task/task_priority';

const props = defineProps({
  taskPriority: {
    type: Object as PropType<TaskPriority>,
    required: true
  },
})

const form = ref(new Form({
  title: null,
  user_id: null,
  huddle_id: null,
  priority: null,
  priority_date: null,
  order: null,
  status: 'todo',
  eager_loads: ['task'],
}))

// computed
const task = computed(() => taskStore().entries.find(i => i.task_id === props.taskPriority.task_id))

const emits = defineEmits(['duplicate'])

// functions
async function duplicate() {
  form.value.title = task.value?.title
  form.value.user_id = props.taskPriority.user_id
  form.value.huddle_id = props.taskPriority.huddle_id
  form.value.priority = props.taskPriority.priority
  form.value.priority_date = props.taskPriority.priority_date
  form.value.color = task.value?.color
  form.value.order = props.taskPriority.order

  await taskPriorityStore().post(form.value)
  emits('duplicate')
  toast.success('Task duplicated', {
    position: 'top-right',
  })
}
</script>