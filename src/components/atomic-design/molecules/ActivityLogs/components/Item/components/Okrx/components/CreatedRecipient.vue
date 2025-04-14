<template>
  <div>
    <span class="text-gray-500 dark:text-black-400" v-html="generateActivityDescription(activity.properties)"></span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  actionableData: {
    type: Object
  },
  activity: {
    type: Object,
    required: true
  },
})

interface LogProperties {
  old: Record<string, string>;
  attributes: Record<string, string>;
  statement: Record<string, string>;
}

function generateActivityDescription(properties: LogProperties): string {
  const { statement } = properties;

  // Generate the description
  return `Added this ${props.actionableData?.type == 'okr' ? 'scoreboard' : 'xfactor'} as recipient for <span class="text-gray-700 dark:text-black-400">${statement.type == 'okr' ? statement?.objective_statement || statement?.xfactor_statement : statement?.xfactor_statement || statement?.objective_statement}</span>.`;
}
</script>
