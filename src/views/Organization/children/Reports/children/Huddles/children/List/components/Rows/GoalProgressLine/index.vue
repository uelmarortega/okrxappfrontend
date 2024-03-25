<template>
  <div class="flex flex-col">
    <div class="h-full my-auto">
      <div :id="uniqueId" class="h-full rounded progress-container" :class="!disableProgress ? 'active' : ''">
        <ProgressLine :disabled="disableProgress" :color="goalsProgress?.color" :percent="goalsProgress?.progress" />
      </div>

      <Tooltip ref="tooltip" :placement="placement" :triggerElId="uniqueId" :size="'md'">
        <div v-if="isToggleData">
          <div class="mb-3" v-if="teamGoals.length > 0">
            <div class="text-muted text-sm">Team {{ label }}</div>
            <ProgressItem :huddle="huddle" v-for="(item, index) in teamGoals" :key="index" :scoreboard="item" />
          </div>
        </div>
        <div v-if="individualGoals.length > 0">
          <div class="flex items-center justify-content-between">
            <div class="text-muted text-sm mb-1">Individual {{ label }}</div>
          </div>
          <ProgressItem :huddle="huddle" v-for="(item, index) in individualGoals" :key="index" :scoreboard="item" />
        </div>
      </Tooltip>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref, getCurrentInstance } from 'vue';

// lib
import extractProgressPercentage from '@/lib/ExtractProgressPercentage';

// common components
import Tooltip from '@/components/atomic-design/atoms/Tooltip.vue'

// relative components
import ProgressLine from '../ProgressLine.vue';
import ProgressItem from './components/ProgressItem.vue'

interface Goal {
  latest_okrx_report?: {
    target: number;
    over_all_target: number;
    progress: number;
  };
  start_value: number;
  target_value: number;
  type: string;
}

const uniqueId = ref<string>('');
const { uid } = getCurrentInstance()!;
uniqueId.value = `_uid_${uid}`;

const props = defineProps({
  teamOkrxBrainstorms: {
    type: Array,
    default: () => []
  },
  individualOkrxBrainstorms: {
    type: Array,
    required: true
  },
  huddle: {
    type: Object,
    required: true
  },
  label: {
    type: String,
    default: 'Goal'
  },
  placement: {
    type: String,
    default: 'right'
  },
  isToggleData: Boolean
});

const teamGoals = computed<any[]>(() => props.teamOkrxBrainstorms);
const individualGoals = computed<any[]>(() => props.individualOkrxBrainstorms);
const goals = computed(() => [...teamGoals.value, ...individualGoals.value]);
// @ts-ignore
const disableProgress = computed(() => goals.value.length === 0 || !goals.value[0]?.latest_okrx_report);

const goalsProgress = computed(() => {
  let overAllProgress = 0;
  // var overAllTarget = 0;
  let foundBelowTarget = false;
  let tolerance = 0;

  // @ts-ignore
  goals.value.forEach((goal: Goal) => {
    let progress = 0;

    if (goal.latest_okrx_report) {
      // @ts-ignore
      // overAllTarget += (parseFloat(goal.latest_okrx_report.target) / parseFloat(goal.latest_okrx_report.over_all_target)) * 100;

      let _tolerance = 0;

      if (goal.start_value > goal.target_value) {
        const targetDiff = goal.latest_okrx_report.progress - goal.latest_okrx_report.target;
        _tolerance = (targetDiff / goal.latest_okrx_report.target) * 100;

        progress = extractProgressPercentage(goal.start_value, goal.target_value, goal.latest_okrx_report.progress);
        progress = progress > 100 ? 100 : progress;
      } else {
        if (goal.latest_okrx_report.target > 0) {
          const targetDiff = goal.latest_okrx_report.target - goal.latest_okrx_report.progress;
          _tolerance = (targetDiff / goal.latest_okrx_report.target) * 100;
        }

        if (goal.latest_okrx_report.progress != 0) {
          if (goal.type === 'lead') {
            // @ts-ignore
            progress = (parseFloat(goal.latest_okrx_report.progress) / parseFloat(goal.latest_okrx_report.over_all_target)) * 100;
          } else if (goal.type === 'lag') {
            progress = extractProgressPercentage(goal.start_value, goal.target_value, goal.latest_okrx_report.progress);
          }
        }

        progress = progress > 100 ? 100 : progress;
      }

      tolerance += _tolerance;

      if (_tolerance > 0) {
        foundBelowTarget = true;
      }
    }

    overAllProgress += progress;
  });

  overAllProgress = overAllProgress / goals.value.length;

  let color = null;
  tolerance = tolerance / goals.value.length;

  if (tolerance > 20) {
    color = 'danger';
  } else if (tolerance <= 0 && !foundBelowTarget) {
    color = 'success';
  } else {
    color = 'yellow';
  }

  return { color, progress: Math.round((overAllProgress + Number.EPSILON) * 100) / 100 };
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
  max-width: initial !important;
}
</style>