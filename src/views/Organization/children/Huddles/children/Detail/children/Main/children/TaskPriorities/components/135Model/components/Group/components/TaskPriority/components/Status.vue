<template>
  <Button
    disabled
    v-if="taskPriority.has_catch_up"
    size="xs"
    class="!py-1 task-placeholder"
    :class="taskPriority.status"
  >
    <span class="mr-2">
      {{ taskPriority.status }}
    </span>
  </Button>
  <dropdown v-else text="Bottom" disabled placement="left" class="z-100">
    <template #trigger>
      <Button size="xs" class="!py-1 task-placeholder" :class="taskPriority.status">
        <span class="mr-2">
          {{ taskPriority.status }}
        </span>
        <Fa :icon="['fal', 'chevron-down']" />
      </Button>
    </template>
    <list-group>
      <list-group-item
        :disabled="status == taskPriority.status"
        @click="updateStatus(status)"
        v-for="status in taskStatuses"
        :key="status"
      >
        {{ status }}
      </list-group-item>
    </list-group>
  </dropdown>
</template>
<script setup lang="ts">
// npm dependencies
import { Button } from 'flowbite-vue'
import { Dropdown, ListGroup, ListGroupItem } from 'flowbite-vue'

// store
import { taskPriorityStore } from '@/stores/task/task_priority'

// enum
import Enum from '@/enum'

// composables
import { onMounted, ref } from 'vue'

const props = defineProps({
  taskPriority: {
    type: Object,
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
  taskPriorityStore()
    .patch(props.taskPriority.task_priority_id, form.value, null, true)
    .then(() => {
      form.value.reset()
    })
}

onMounted(() => {
  form.value.status = props.taskPriority.status
})
</script>
