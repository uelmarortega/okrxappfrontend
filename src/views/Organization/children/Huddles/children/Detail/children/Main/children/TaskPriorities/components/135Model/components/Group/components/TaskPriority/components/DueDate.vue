<template>
  <div
    class="text-sm cursor-default"
    :id="tooltipId"
    v-tippy="{
      content: `<div class='text-sm'><span> Due Date: </span> ${useDateFormatter().formatDate(
        taskPriority.due_date
      )} </div>`
    }"
  >
    <Fa :icon="['fal', 'calendar']" class="inline-block mr-2" />
    {{ useDateFormatter().formatDate(taskPriority.priority_date, 'MMMM dd') }}
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

const props = defineProps({
  taskPriority: {
    type: Object,
    required: true
  }
})

// tooltip id
const tooltipId = computed(() => `task-priority-due-date-${props.taskPriority.task_priority_id}`)
</script>
