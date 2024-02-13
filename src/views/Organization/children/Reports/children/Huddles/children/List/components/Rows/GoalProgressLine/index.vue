<template>
  <div class="h-full my-auto">
    <div :id="`popover-${_uid}`" class="h-100 rounded progress-container" :class="!disableProgress ? 'active' : ''">
      <ProgressLine :disabled="disableProgress" :color="goalsProgress.color" :percent="goalsProgress.progress" />
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed, ref } from 'vue';

// lib
import extractProgressPercentage from '@/lib/ExtractProgressPercentage';

// composables
import useFloat from '@/composables/utils/useFloat'

// relative components
import ProgressLine from '../ProgressLine.vue';
import ProgressItem from './components/ProgressItem.vue';

const props = defineProps({
  huddle: {
    type: Object,
    required: true
  },
  teamOkrxBrainstorms: {
    type: Array,
    default: () => ([])
  },
  individualOkrxBrainstorms: {
    type: Array,
    required: true
  },
  label: {
    type: String,
    default: 'Goal'
  }
})

const teamGoals = computed(() => props.teamOkrxBrainstorms.map(i => i.scoreboard));
const individualGoals = computed(() => props.individualOkrxBrainstorms.map(i => i.scoreboard));
const disableProgress = computed(() => !(goals.value.length > 0 && goals.value[0].latest_scoreboard_report));
const goals = computed(() => [...teamGoals.value, ...individualGoals.value]);


const goalsProgress = computed(() => {
  let overAllProgress = 0;
  let overAllTarget = 0;
  let foundBelowTarget = false;
  let tolerance = 0;

  goals.value.forEach(i => {
    let progress = 0;

    if (i.latest_scoreboard_report) {
      overAllTarget += (useFloat().parseFloat(i.latest_scoreboard_report.target) / useFloat().parseFloat(i.latest_scoreboard_report.over_all_target)) * 100;

      let _tolerance = 0;

      if (i.starting_value > i.target_value) {
        const targetDiff = i.latest_scoreboard_report.progress - i.latest_scoreboard_report.target;
        _tolerance = (targetDiff / i.latest_scoreboard_report.target) * 100;

        progress = extractProgressPercentage(i.starting_value, i.target_value, i.latest_scoreboard_report.progress);
        progress = progress > 100 ? 100 : progress;
      } else {
        if (i.latest_scoreboard_report.target > 0) {
          const targetDiff = i.latest_scoreboard_report.target - i.latest_scoreboard_report.progress;
          _tolerance = (targetDiff / i.latest_scoreboard_report.target) * 100;
        }

        if (i.latest_scoreboard_report.progress != 0) {
          if (i.type === 'lead') {
            progress = (parseFloat(i.latest_scoreboard_report.progress) / useFloat().parseFloat(i.latest_scoreboard_report.over_all_target)) * 100;
          } else if (i.type === 'lag') {
            progress = extractProgressPercentage(i.starting_value, i.target_value, i.latest_scoreboard_report.progress);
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
</style>
<style lang="scss">
.goal-progress-popover {
  max-width: initial !important;
}
</style>