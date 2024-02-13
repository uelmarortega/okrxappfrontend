<template>
  <div>
    <div class="d-flex justify-content-between mb-1">
      <div class="text-nowrap">
        {{ scoreboard.name }}
      </div>
      <div class="ml-auto pl-3">
        <div class="progres-line-container">
          <ProgressLine :color="progress.color" :percent="progress.progress" popover_item />
        </div>
      </div>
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
import ProgressLine from '../../ProgressLine.vue'

const props = defineProps({
  huddle: {
    type: Object,
    required: true
  },
  scoreboard: {
    type: Object,
    required: true
  }
})

const progress = computed(() => {
  let tolerance = 0;
  let progressValue = 0;
  let upwardProgress = true;

  if (props.scoreboard.starting_value > props.scoreboard.target_value) {
    upwardProgress = false;
    const targetDiff =
      props.scoreboard.latest_scoreboard_report.progress -
      props.scoreboard.latest_scoreboard_report.target;

    tolerance =
      (targetDiff / props.scoreboard.latest_scoreboard_report.target) * 100;

    progressValue = extractProgressPercentage(
      props.scoreboard.starting_value,
      props.scoreboard.target_value,
      props.scoreboard.latest_scoreboard_report.progress
    );
    progressValue = progressValue > 100 ? 100 : progressValue;
  } else {
    if (props.scoreboard.latest_scoreboard_report.target > 0) {
      const targetDiff =
        props.scoreboard.latest_scoreboard_report.target -
        props.scoreboard.latest_scoreboard_report.progress;
      tolerance =
        (targetDiff / props.scoreboard.latest_scoreboard_report.target) * 100;
    }

    if (props.scoreboard.type === 'lead') {
      if (props.scoreboard.latest_scoreboard_report.target > 0) {
        progressValue =
          (useFloat().customParseFloat(
            props.scoreboard.latest_scoreboard_report.progress
          ) /
            useFloat().customParseFloat(
              props.scoreboard.latest_scoreboard_report.over_all_target
            )) *
          100;
      }
    } else if (props.scoreboard.type === 'lag') {
      progressValue = extractProgressPercentage(
        props.scoreboard.starting_value,
        props.scoreboard.target_value,
        props.scoreboard.latest_scoreboard_report.progress
      );
    }

    progressValue = progressValue > 100 ? 100 : progressValue;
  }

  let color = null;

  if (
    tolerance > 20 ||
    (upwardProgress && progressValue < props.scoreboard.starting_value)
  ) {
    color = 'danger';
  } else if (tolerance <= 0) {
    color = 'success';
  } else {
    color = 'yellow';
  }

  return { color, progress: Math.round(progressValue * 100) / 100 };
});

</script>

<style lang="scss" scoped>
.progres-line-container {
  width: 100px;
}
</style>