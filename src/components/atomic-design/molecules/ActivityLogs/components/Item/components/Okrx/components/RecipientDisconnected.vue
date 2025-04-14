<template>
  <div>
    <span class="text-gray-500 dark:text-black-400" v-html="generateActivityDescription(activity.properties)"></span>
  </div>
</template>

<script setup lang="ts">

const props = defineProps({
  actionableData: {
    type: Object,
  },
  activity: {
    type: Object,
    required: true
  },
})

interface LogProperties {
  contributor: Record<string, string>;
  recipient: Record<string, string>;
}

function generateActivityDescription(properties: LogProperties): string {
  const { contributor } = properties;

  // Generate the description
  return `Disconnected a contributor ${props.actionableData?.type == 'okr' ? 'scoreboard' : 'xfactor'}: <span class="text-gray-700 dark:text-white">${contributor.type == 'okr' ? contributor?.objective_statement || contributor?.xfactor_statement : contributor?.xfactor_statement || contributor?.objective_statement}</span>.`;
}
</script>
