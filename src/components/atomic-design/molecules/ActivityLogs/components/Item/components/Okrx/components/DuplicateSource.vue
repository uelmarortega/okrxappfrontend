<template>
  <div>
    <span class="text-gray-500 dark:text-black-400" v-html="generateActivityDescription(activity.properties)"></span>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { computed } from 'vue';

// enums
import Model from '@/enum/modules/Model'

const props = defineProps({
  activity: {
    type: Object,
    required: true
  },
  moduleType: {
    type: String,
    default: 'okrx'
  }
})

interface LogProperties {
  duplicated_okrx: Record<string, string>;
}

const moduleLabel = computed(() => {
  if (props.moduleType === Model.Kpi) {
    return 'KPI';
  }
  return 'Scoreboard';
});

function generateActivityDescription(properties: LogProperties): string {
  const { duplicated_okrx } = properties;

  // Generate the description
  return `Duplicated the ${moduleLabel.value}. Duplicated ${moduleLabel.value} name <span class="text-gray-700 dark:text-white">${duplicated_okrx.objective_statement}</span>.`;
}
</script>