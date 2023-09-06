<template>
  <div class="ml-auto mr-3 cursor-default" :id="tooltipId">
    <Icon1Big v-if="taskPriority.priority === '1-big'" />
    <Icon3Medium v-else-if="taskPriority.priority === '3-medium'" />
    <Icon5Small v-else-if="taskPriority.priority === '5-small'" />
  </div>
  <Tooltip ref="tooltip"  :triggerElId="tooltipId">
    <div>
      {{ taskPriority.priority }}
    </div>
  </Tooltip>
</template>
<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';

// common components
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue';
import Icon1Big from '@/components/atomic-design/atoms/icons/task/1big.vue';
import Icon3Medium from '@/components/atomic-design/atoms/icons/task/3medium.vue';
import Icon5Small from '@/components/atomic-design/atoms/icons/task/5small.vue';

const props = defineProps({
  taskPriority: {
    type: Object,
    required: true
  },
})

// computed
const tooltipId = computed(() => `task-priority-${props.taskPriority.task_priority_id}`)
</script>