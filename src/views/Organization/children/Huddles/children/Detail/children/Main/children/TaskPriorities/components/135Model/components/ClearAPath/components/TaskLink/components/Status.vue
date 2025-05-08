<template>
  <dropdown text="Bottom" disabled placement="top" class="z-100">
    <template #trigger>
      <Button size="xs" class="!py-1 task-placeholder rounded-md" :class="task.status">
        <span class="mr-2 capitalize dark:text-white">
          {{ task.status }}
        </span>
        <Fa :icon="['fal', 'chevron-down']" />
      </Button>
    </template>
    <list-group>
      <list-group-item :disabled="status == task.status" @click="updateStatus(status)" v-for="status in taskStatuses"
        :key="status" class="capitalize dark:bg-black-600 dark:text-black-400" :class="{'!dark:bg-black-700 dark:text-white': status == task.status}">
        {{ status }}
      </list-group-item>
    </list-group>
  </dropdown>
</template>

<script setup lang="ts">
// npm dependencies
import { Button } from 'flowbite-vue'
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'
import { onMounted, ref, type PropType } from 'vue'

// store
import { taskStore } from '@/stores/task/task'

// enum
import Enum from '@/enum'

// composables
import type { Task } from '@/types/Task/Task'

const props = defineProps({
  task: {
    type: Object as PropType<Task>,
    required: true
  }
})

// state
const form = ref<Form>(
  new Form({
    status: null
  })
)

// computed
const taskStatuses = Object.values(Enum.Task.TaskStatus)

function updateStatus(status: any) {
  form.value.status = status
  taskStore()
    .patch(props.task.task_id, form.value, null, true)
    .then(() => {
      form.value.reset()
    })
}

onMounted(() => {
  form.value.status = props.task.status
})
</script>
