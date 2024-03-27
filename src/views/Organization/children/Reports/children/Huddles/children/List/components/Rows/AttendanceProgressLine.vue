<template>
  <div class="flex flex-col">
    <div class="h-full my-auto">
      <div :id="uniqueId" class="h-full rounded progress-container" :class="!disableProgress ? 'active' : ''">
        <ProgressLine :percent="attendanceRate" />
      </div>

      <Tooltip ref="tooltip" placement="top" :triggerElId="uniqueId" size="xl" class="goal-progress-popover">
        <div class="mb-2 text-center">
          <div class="text-muted text-sm">Present</div>
          <span class="success">{{ useReadable().makeHumanReadable(present) }}</span>
        </div>
        <div class="mb-2 text-center">
          <div class="text-muted text-sm">Absent</div>
          <span class="danger">{{ useReadable().makeHumanReadable(absent) }}</span>
        </div>
        <div class="text-center">
          <div class="text-muted text-sm">Leave</div>
          <span class="yellow">{{ useReadable().makeHumanReadable(leave) }}</span>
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

const present = computed(() => {
  if (props.huddle) {
    return props.huddle.present_attendances_count
  }
  return 0
})

const leave = computed(() => {
  if (props.huddle) {
    return props.huddle.vacation_leave_attendances_count + props.huddle.sick_leave_attendances_count
  }
  return 0
})

const absent = computed(() => {
  if (props.huddle) {
    return props.huddle.huddle_attendances_count - props.huddle.present_attendances_count - leave.value
  }
  return 0
})

const disableProgress = computed(() => present.value == 0)


const attendanceRate = computed(() => {
  if (props.huddle?.huddle_attendances_count) {
    const totalHuddles = present.value + absent.value + leave.value;
    const attendanceRate = (present.value / totalHuddles) * 100;
    return Math.round((attendanceRate + Number.EPSILON) * 100) / 100;
  }
  return 0;
});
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