<template>
  <input @change="submit" ref="input" class="w-full text-lg focus:ring-2 p-3 rounded focus:ring-blue-300 outline-none border dark:bg-black-600 dark:border-gray-600 dark:text-white dark:focus:ring-0" v-model="form.title">
</template>
<script setup lang="ts">
// npm dependencies
import { onMounted, ref, type PropType } from 'vue';

// stores
import { taskStore } from '@/stores/task/task';

// custom types
import type { Task } from '@/types/Task/Task';

const props = defineProps({
  task: {
    type: Object as PropType<Task>,
    required: true,
  }
})

// refs
const input = ref<HTMLInputElement>()
const form = ref(new Form({
  title: null,
}))

// functions
function submit() {
  taskStore().patch(props.task.task_id, form.value, null, true)
  .then(() => {
    toast.success('Task title updated', {
      position: 'top-right',
    })
  })
}
function focus() {
  input.value?.focus()
}

onMounted(() => {
  form.value.title = props.task.title

  focus()
})

defineExpose({
  focus
})
</script>