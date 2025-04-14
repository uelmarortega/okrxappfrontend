<template>
  <div class="text-sm cursor-default dark:text-white" :id="tooltipId" v-tippy="{ content: tooltipContent }">
    <Fa :icon="['fal', 'calendar']" class="inline-block mr-2" />
    <span v-if="huddle?.task_frequency === 'daily'">
      {{ useDateFormatter().formatDate(taskPriority.priority_date, 'MMMM dd') + `${dueDateTimeFormatter ? `,
      ${dueDateTimeFormatter}` : ''}` }}
    </span>
    <span v-else-if="taskPriority.is_catch_up && huddle?.task_frequency === 'weekly'">
      {{ useDateFormatter().formatDate(taskPriority.priority_date, 'dd MMM') }} -
      {{ useDateFormatter().formatDate(lastDateInWeek!, 'dd MMM') + `${dueDateTimeFormatter ? `,
      ${dueDateTimeFormatter}` : ''}` }}
    </span>
    <span v-else>
      {{ useDateFormatter().formatDate(taskPriority.priority_date, 'dd MMM') }} -
      {{ useDateFormatter().formatDate(lastDateInWeek!, 'dd MMM') + `${dueDateTimeFormatter ? `,
      ${dueDateTimeFormatter}` : ''}` }}

    </span>
  </div>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue'
import { format, parse } from 'date-fns';
// stores
import { huddleStore } from '@/stores/huddle/huddle'

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter'

const props = defineProps({
  taskPriority: {
    type: Object,
    required: true
  },
  lastDateInWeek: {
    type: String,
  }
})

const huddle = computed(() =>
  huddleStore().entries.find((i: any) => i.huddle_id == props.taskPriority.huddle_id)
)

const dueDateTimeFormatter = computed(() => {
  if (!props.taskPriority?.end_time) return null; // Check if end_time exists
  const time = parse(props.taskPriority.end_time, "HH:mm:ss", new Date());
  return format(time, "h:mm a");
});

// tooltip id
const tooltipId = computed(() => `task-priority-due-date-${props.taskPriority.task_priority_id}`)

const tooltipContent = computed(() => {
  const dateFormatter = useDateFormatter();
  if (huddle.value?.task_frequency === 'daily') {
    return `<div class='text-sm'><span> Due Date: </span> ${dateFormatter.formatDate(
      props.taskPriority.due_date
    ) + `${dueDateTimeFormatter.value ? `, ${dueDateTimeFormatter.value}` : ''}`}</div>`;
  } else if (props.taskPriority.is_catch_up && huddle.value?.task_frequency == 'weekly') {
    return `<div class='text-sm'>
              <span> Priority Date: </span> ${dateFormatter.formatDate(props.taskPriority.priority_date)} <br />
              <span> Due Date: </span>  ${dateFormatter.formatDate(props.lastDateInWeek!)}
            </div>`;
  } else {
    return `<div class='text-sm'>
              <span> Priority Date: </span> ${dateFormatter.formatDate(props.taskPriority.priority_date)} <br />
              <span> Due Date: </span>  ${dateFormatter.formatDate(props.lastDateInWeek!) + `${dueDateTimeFormatter.value ? `,
      ${dueDateTimeFormatter.value}` : ''}`} 
            </div>`;
  }
});
</script>
