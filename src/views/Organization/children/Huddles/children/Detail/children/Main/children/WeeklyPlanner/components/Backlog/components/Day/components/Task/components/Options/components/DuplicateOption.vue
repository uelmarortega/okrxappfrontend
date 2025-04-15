<template>
  <list-group-item @click="duplicate" :disabled="form.busy">
    <template #prefix>
      <Fa :icon="['fal', 'clone']"></Fa>
    </template>
    Duplicate
  </list-group-item>
</template>
<script setup lang="ts">
import { ListGroupItem } from 'flowbite-vue'
import { taskStore } from '@/stores/task/task';
import type { Task } from '@/types/Task/Task';
import { ref, type PropType } from 'vue';

const props = defineProps({
  task: {
    type: Object as PropType<Task>,
    required: true
  }
})

const emits = defineEmits(['duplicate'])

// refs
const form = ref(new Form({
  title: null,
  assigned_user_id: null,
  start_date: null,
  sort: null,
  status: 'todo',
  color: null,
}))

// functions
async function duplicate() {
  form.value.title = props.task.title
  form.value.assigned_user_id = props.task.assigned_user_id
  form.value.start_date = props.task.start_date
  form.value.color = props.task.color
  form.value.order = props.task.order

  await taskStore().post(form.value)
  emits('duplicate')
  toast.success('Task duplicated', {
    position: 'top-right',
  })
}
</script>