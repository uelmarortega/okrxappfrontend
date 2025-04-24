<template>
  <div>
    <span class="text-gray-500 dark:text-black-400" v-html="generateActivityDescription(activity.properties)"></span>
  </div>
</template>

<script setup lang="ts">
// npm dependencies
import { format } from 'date-fns';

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

  // Format the date using date-fns to "MMMM d" format
  const formattedDate = format(new Date(attributes.date), 'MMMM d');

  // Check if the value has changed
  if (old.value !== attributes.value) {
    return `Updated the <span class="text-gray-700 dark:text-white">Progress</span> value for <span class="text-gray-700 dark:text-white">${formattedDate}</span> from <span class="text-gray-700 dark:text-white">${old.value}</span> to <span class="text-gray-700 dark:text-white">${attributes.value}</span>.`;
  }

  return 'No changes detected.';
}
</script>
