<template>
  <div class="text-sm cursor-default" :id="tooltipId" v-tippy="{ content: tooltipContent }">
    <Fa :icon="['fal', 'calendar']" class="inline-block mr-2" />
    <span v-if="huddle?.task_frequency === 'daily'">
      {{ useDateFormatter().formatDate(taskPriority.due_date, 'MMMM dd') }}
    </span>
    <span v-else-if="taskPriority.is_catch_up">
      {{
        useDateFormatter().formatDate(taskPriority.priority_date, 'MMMM dd') }}
    </span>
    <span v-else>
      {{ useDateFormatter().formatDate(taskPriority.priority_date, 'MMMM dd') }} - {{
        useDateFormatter().formatDate(taskPriority.due_date, 'MMMM dd') }}
    </span>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'

// stores
import { huddleStore } from '@/stores/huddle/huddle'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

const props = defineProps({
  taskPriority: {
    type: Object,
    required: true
  }
})

const huddle = computed(() =>
  huddleStore().entries.find((i: any) => i.huddle_id == props.taskPriority.huddle_id)
)
// tooltip id
const tooltipId = computed(() => `task-priority-due-date-${props.taskPriority.task_priority_id}`)

const tooltipContent = computed(() => {
  const dateFormatter = useDateFormatter();
  if (huddle.value?.task_frequency === 'daily') {
    return `<div class='text-sm'><span> Due Date: </span> ${dateFormatter.formatDate(
      props.taskPriority.due_date
    )}</div>`;
  } else if (props.taskPriority.is_catch_up) {
    return `<div class='text-sm'>
              <span> Priority Date: </span> ${dateFormatter.formatDate(props.taskPriority.priority_date)} <br />
              <span> Due Date: </span>  ${dateFormatter.formatDate(props.taskPriority.due_date)} (Catch Up) 
            </div>`;
  } else {
    return `<div class='text-sm'>
              <span> Priority Date: </span> ${dateFormatter.formatDate(props.taskPriority.priority_date)} <br />
              <span> Due Date: </span>  ${dateFormatter.formatDate(props.taskPriority.due_date)} 
            </div>`;
  }
});
</script>
