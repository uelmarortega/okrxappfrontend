<template>
  <div class="rounded border bg-white">
    {{ task.title }}
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';

// store
import { taskStore } from '@/stores/task/task'

const props = defineProps({
  taskPriority: {
    type: Object,
    required: true
  },
})

// computed
const task = computed(() => taskStore().entries.find((i:any) => i.task_id === props.taskPriority.task_id))
</script>