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
  duplicator_okrx: Record<string, string>;
}

function generateActivityDescription(properties: LogProperties): string {
  const { duplicator_okrx } = properties;

  // Generate the description
  return `Scoreboard duplicated from <span class="text-gray-700">${duplicator_okrx.objective_statement}</span>.`;
}
</script>