<template>
  <div class="text-sm cursor-default" :id="tooltipId">
    <Fa :icon="['fal', 'calendar']" class="inline-block mr-2" />
    {{ useDateFormatter().formatDate(taskPriority.priority_date, 'MMMM dd') }}
  </div>
  <Tooltip ref="tooltip" :triggerElId="tooltipId">
    <div>
      <span> Due Date: </span>
      {{ useDateFormatter().formatDate(taskPriority.due_date) }}
    </div>
  </Tooltip>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';

// composables
import { useDateFormatter } from '@/composables/utils/useDateFormatter';

// common components
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue';

const props = defineProps({
  taskPriority: {
    type: Object,
    required: true
  },
})

// tooltip id
const tooltipId = computed(() => `task-priority-due-date-${props.taskPriority.task_priority_id}`)
</script>