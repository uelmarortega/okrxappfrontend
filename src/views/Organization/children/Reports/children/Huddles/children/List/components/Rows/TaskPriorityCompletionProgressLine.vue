<template>
  <div class="flex flex-col">
    <div class="h-full my-auto">
      <div :id="uniqueId" class="h-full rounded progress-container" :class="!disableProgress ? 'active' : ''">
        <ProgressLine :disabled="disableProgress" :percent="taskCompletion" />
      </div>

      <Tooltip ref="tooltip" placement="top" :triggerElId="uniqueId" size="xl" class="goal-progress-popover"
        v-if="!disableProgress">
        <div class="mb-2 text-center">
          <div class="text-muted text-sm">Completed Task Priorities</div>
          <span class="success">{{ useReadable().makeHumanReadable(completedTaskPrioritiesCount) }}</span>
        </div>
        <div class="text-center">
          <div class="text-muted text-sm">Uncompleted Task Priorities</div>
          <span class="danger">{{ useReadable().makeHumanReadable(unCompletedTaskPrioritiesCount) }}</span>
        </div>
      </Tooltip>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, getCurrentInstance } from 'vue';

// common components
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'

// relative components
import ProgressLine from './ProgressLine.vue';

//composables
import useReadable from '@/composables/utils/useReadable'

const props = defineProps({
  huddle: {
    type: Object,
    required: true
  },
})

const uniqueId = ref<string>('');
const { uid } = getCurrentInstance()!;
uniqueId.value = `_uid_${uid}`;


const taskCompletion = computed(() => {
  if (props.huddle?.task_priorities_count) {
    var completion_rate = (props.huddle.completed_task_priorities_count / props.huddle.task_priorities_count) * 100
    return Math.round((completion_rate + Number.EPSILON) * 100) / 100
  }
  return 0
})

const completedTaskPrioritiesCount = computed(() => {
  if (props.huddle?.completed_task_priorities_count) {
    return props.huddle.completed_task_priorities_count
  }
  return 0
})

const disableProgress = computed(() => completedTaskPrioritiesCount.value == 0)

const unCompletedTaskPrioritiesCount = computed(() => {
  if (props.huddle) {
    return props.huddle.task_priorities_count - props.huddle.completed_task_priorities_count
  }
  return 0
})

</script>

<style lang="scss" scoped>
.progress-container {
  cursor: initial;

  &.active {
    &:hover {
      background: white;
      border-radius: 0 !important;
      box-shadow: 0 .3rem .6rem rgba(0, 0, 0, .08) !important;
    }
  }
}

.goal-progress-popover {
  .success {
    color: #34D188 !important;
  }

  .yellow {
    color: #FFA953 !important;

  }

  .danger {
    color: #FF4E66 !important;
  }
}
</style>