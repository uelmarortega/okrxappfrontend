<template>
  <div>
    <span class="text-gray-500" v-html="generateActivityDescription(activity.properties)"></span>
  </div>
</template>

<script setup lang="ts">

defineProps({
  activity: {
    type: Object,
    required: true
  },
})

interface LogProperties {
  old: Record<string, string>;
  attributes: Record<string, string>;
}

function generateActivityDescription(properties: LogProperties): string {
  const { attributes } = properties;

  // Generate the description
  return `Created the ${attributes.type == 'okr' ? 'scoreboard' : 'xfactor'} <span class="text-gray-700 capitalize">${attributes.type == 'okr' ? attributes.objective_statement : attributes.xfactor_statement}</span>.`;
}
</script>
