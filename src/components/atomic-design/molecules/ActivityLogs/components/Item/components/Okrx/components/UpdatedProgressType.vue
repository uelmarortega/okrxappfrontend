<template>
  <div>
    <span class="text-gray-500 dark:text-black-400" v-html="generateActivityDescription(activity.properties)"></span>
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
  const { old, attributes } = properties;

  // Check if the value has changed
  if (old.progress_type !== attributes.progress_type) {
    return `Updated the scoreboard's <span class="text-gray-700 dark:text-white">Key Result Progress Type</span> from <span class="text-gray-700 dark:text-white capitalize">${old.progress_type}</span> to <span class="text-gray-700 dark:text-white capitalize">${attributes.progress_type}</span>.`;
  }

  return 'No changes detected.';
}
</script>
