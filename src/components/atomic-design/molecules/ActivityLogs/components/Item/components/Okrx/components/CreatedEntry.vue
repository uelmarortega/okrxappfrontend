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
  const { attributes } = properties;

  // Format the date using date-fns to "MMMM d" format
  const formattedDate = format(new Date(attributes.date), 'MMMM d');

  // Generate the description
  return `Created the <span class="text-gray-700 dark:text-white">Progress</span> value for <span class="text-gray-700 dark:text-white">${formattedDate}</span> to <span class="text-gray-700 dark:text-white">${attributes.value}</span>.`;
}
</script>
