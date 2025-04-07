<template>
  <Button disabled v-if="taskPriority.has_catch_up" size="xs" class="!py-1 px-2 rounded-sm task-placeholder"
    :class="taskPriority.status">
    <span class="mr-2 capitalize">
      {{ taskPriority.status }}
    </span>
  </Button>
  <Popper v-else ref="popper" trigger="click-to-toggle">
    <template #trigger>
      <button size="xs" class="py-1 px-2 task-placeholder capitalize" :class="taskPriority.status">
        <span class="mr-2">
          {{ taskPriority.status }}
        </span>
        <Fa :icon="['fal', 'chevron-down']" />
      </button>
    </template>
    <template #default="{ close }">
      <div class="w-[200px] capitalize text-base dark:text-white">
        <list-group-item :disabled="status == taskPriority.status" @click="updateStatus(status); close()"
          v-for="status in taskStatuses" :key="status" :class="{'dark:!bg-black-700' : status == taskPriority.status}">
          {{ status }}
        </list-group-item>
      </div>
    </template>
  </Popper>
</template>
<script setup lang="ts">
// npm dependencies
import { Button } from 'flowbite-vue'
import { ListGroupItem } from 'flowbite-vue'

// store
import { taskPriorityStore } from '@/stores/task/task_priority'

// enum
import Enum from '@/enum'

// composables
import { ref } from 'vue'

// common components
import Popper from '@/components/atomic-design/atoms/Popper.vue';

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
</script>
