<template>
  <div class="flex flex-col">
    <div class="h-full my-auto">
      <div :id="uniqueId" class="h-full rounded progress-container active">
        <ProgressLine :percent="huddleCompletionRate" />
      </div>

      <Tooltip ref="tooltip" placement="top" :triggerElId="uniqueId" size="xl" class="goal-progress-popover">
        <div class="mb-2 text-center">
          <div class="text-muted text-sm">Completed Huddles</div>
          <span class="success">{{ useReadable().makeHumanReadable(completedHuddlesCount) }}</span>
        </div>
        <div class="text-center">
          <div class="text-muted text-sm">Missed Huddles</div>
          <span class="danger">{{ useReadable().makeHumanReadable(unCompletedHuddlesCount) }}</span>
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


const huddleCompletionRate = computed(() => {
  if (props.huddle?.huddle_sessions_count) {
    var completion_rate = (props.huddle.completed_huddle_sessions_count / props.huddle.huddle_sessions_count) * 100
    return Math.round((completion_rate + Number.EPSILON) * 100) / 100
  }
  return 0
})

const completedHuddlesCount = computed(() => {
  if (props.huddle?.completed_huddle_sessions_count) {
    return props.huddle.completed_huddle_sessions_count
  }
  return 0
})

const unCompletedHuddlesCount = computed(() => {
  if (props.huddle) {
    return props.huddle.huddle_sessions_count - props.huddle.completed_huddle_sessions_count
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