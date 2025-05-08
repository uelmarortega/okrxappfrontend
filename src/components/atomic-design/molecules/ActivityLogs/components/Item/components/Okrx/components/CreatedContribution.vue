<template>
  <div>
    <span class="text-gray-500 dark:text-black-400" v-html="generateActivityDescription(activity?.properties)"></span>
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
  recipient: Record<string, string>;
}

function generateActivityDescription(properties: LogProperties): string {
  const { attributes, recipient } = properties;

  // Format the date using date-fns to "MMMM d" format
  const formattedDate = format(new Date(attributes.date), 'MMMM d');

  // Generate the description
  return `Contributed a value of <span class="text-white dark:text-black-400">${attributes?.contribution}</span> on <span class="text-white dark:text-black-400">${formattedDate}</span> for <span class="text-white dark:text-black-400">${attributes.type == 'okr' ? recipient?.objective_statement || recipient?.xfactor_statement : recipient?.xfactor_statement || recipient?.objective_statement}</span>.`;
}
</script>
