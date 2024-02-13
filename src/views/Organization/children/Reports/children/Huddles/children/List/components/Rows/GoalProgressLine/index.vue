<template>
  <div class="h-full my-auto">
    <div class="h-full rounded progress-container" :class="!disableProgress ? 'active' : ''" v-tippy="{
      content: `
        <div class='mb-2' v-if='${teamGoals.length > 0}'>
                      <div class='text-muted text-sm'>Team ${label} </div>
                            <ProgressItem :huddle='${huddle}' v-for='goal in teamGoals' :scoreboard='goal' />
  </div>
  `, placement: 'right'
    }">
      <ProgressLine :disabled="disableProgress" :color="goalsProgress.color" :percent="goalsProgress.progress" />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue';

// lib
import extractProgressPercentage from '@/lib/ExtractProgressPercentage';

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
  }
});

const teamGoals = computed(() => props.teamOkrxBrainstorms);
const individualGoals = computed(() => props.individualOkrxBrainstorms);
const goals = computed(() => [...teamGoals.value, ...individualGoals.value]);
const disableProgress = computed(() => goals.value.length === 0 || !goals.value[0]?.latest_okrx_report);

const goalsProgress = computed(() => {
  let overAllProgress = 0;
  let overAllTarget = 0;
  let foundBelowTarget = false;
  let tolerance = 0;

  goals.value.forEach((goal: Goal) => {
    let progress = 0;

    if (goal.latest_okrx_report) {
      overAllTarget += (parseFloat(goal.latest_okrx_report.target) / parseFloat(goal.latest_okrx_report.over_all_target)) * 100;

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