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
  duplicated_okrx: Record<string, string>;
}

function generateActivityDescription(properties: LogProperties): string {
  const { duplicated_okrx } = properties;

  // Generate the description
  return `Duplicated the scoreboard. Duplicated scoreboard name <span class="text-gray-700">${duplicated_okrx.objective_statement}</span>.`;
}
</script>