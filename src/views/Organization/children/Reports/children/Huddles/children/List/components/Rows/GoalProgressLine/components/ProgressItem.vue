<template>
  <div>
    <div class="flex justify-content-between">
      <div class="text-nowrap font-extralight truncate w-[500px]">
        {{  finalStatement }}{{ props.scoreboard.okrx_id }}
      </div>
      <div class="ml-auto pl-3">
        <div class="progres-line-container">
          <!-- @vue-ignore -->
          <ProgressLine :color="progress.color" :percent="progress.progress" popover_item />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';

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
  const targetValue = props.scoreboard?.target_value;
  const progressValue = props.scoreboard?.latest_okrx_report?.progress;

  if (progressValue === undefined || targetValue === undefined) {
    return { color: null, progress: 0 };
  }

  let computedProgress = (progressValue / targetValue) * 100;

  // Ensure computed progress is not greater than 100%
  computedProgress = Math.min(computedProgress, 100);

  let color = null;

  const toleranceFrom = 80;
  const toleranceTo = 50;

  if (computedProgress < toleranceTo) {
    color = 'danger';
  } else if (computedProgress >= toleranceTo && computedProgress < toleranceFrom) {
    color = 'yellow';
  } else if (computedProgress >= toleranceFrom && computedProgress <= 100) {
    color = 'success';
  }

  return { color, progress: Math.round(computedProgress * 100) / 100 };
});


const finalStatement = computed(() => {
  if(props.scoreboard?.type === 'xfactor') {
    return props.scoreboard.xfactor_statement;
  }else {
   return props.scoreboard.objective_statement
  }
});
</script>

<style lang="scss" scoped>
.progres-line-container {
  width: 100px;
}
</style>