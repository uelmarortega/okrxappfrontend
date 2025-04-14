<template>
  <div class="flex items-center">
    <div>
      <span class="text-gray-500 dark:text-black-400" v-html="generateActivityDescription(activity.properties)"></span>
    </div>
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
  cumulative_average_value: Record<string, string>; // strictly for cumulative
}

function generateActivityDescription(properties: LogProperties): string {
  const attributes = properties;

  return `Updated the scoreboard's <span class="text-gray-700 dark:text-white">Cumulative</span> value to <span class="text-gray-700 dark:text-white">${attributes.cumulative_average_value}</span>.`;
}

</script>
